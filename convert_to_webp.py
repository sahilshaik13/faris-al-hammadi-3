#!/usr/bin/env python3
"""
convert_to_webp.py
==================
Converts all raster images (PNG, JPG, JPEG, GIF, BMP, TIFF) inside
frontend/public and frontend/src to WebP format, then updates every
reference in JS/JSX/TS/TSX/CSS/JSON/HTML source files.

Features:
  - Preserves transparency (RGBA -> WebP lossless for PNGs with alpha)
  - Quality 85 for photos (lossy), lossless for transparent images
  - Keeps originals as backups unless --delete-originals is passed
  - Dry-run mode with --dry-run
  - Skips already-converted WebP files
  - Prints a savings summary at the end
"""

import argparse
import os
import re
import sys
from pathlib import Path
from PIL import Image

# ── Configuration ──────────────────────────────────────────────────────────────

SCAN_DIRS = [
    "frontend/public",
    "frontend/src",
]

SOURCE_EXTENSIONS = {".js", ".jsx", ".ts", ".tsx", ".css", ".html", ".json"}
IMAGE_EXTENSIONS  = {".png", ".jpg", ".jpeg", ".gif", ".bmp", ".tiff", ".tif"}

WEBP_QUALITY   = 85   # lossy quality for opaque images (0-100)
WEBP_LOSSLESS  = True # use lossless for images with transparency

# ── Helpers ────────────────────────────────────────────────────────────────────

def has_transparency(img: Image.Image) -> bool:
    if img.mode == "RGBA":
        return img.getchannel("A").getextrema()[0] < 255
    if img.mode == "P":
        transparent = img.info.get("transparency", -1)
        return transparent >= 0
    return False


def convert_image(src: Path, dry_run: bool, delete_original: bool) -> tuple:
    """
    Convert *src* to WebP next to the original.
    Returns (original_bytes, webp_bytes, skipped).
    """
    dst = src.with_suffix(".webp")

    if dst.exists():
        return src.stat().st_size, dst.stat().st_size, True

    if dry_run:
        print(f"  [DRY] Would convert: {src.name} -> {dst.name}")
        return src.stat().st_size, 0, False

    try:
        with Image.open(src) as img:
            # Normalise mode
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGBA" if has_transparency(img) else "RGB")

            transparent = has_transparency(img)

            save_kwargs = {"format": "WEBP"}
            if transparent:
                save_kwargs["lossless"] = True
            else:
                save_kwargs["quality"]  = WEBP_QUALITY
                save_kwargs["method"]   = 6  # best compression effort

            img.save(dst, **save_kwargs)

        orig_size = src.stat().st_size
        webp_size = dst.stat().st_size

        if delete_original:
            src.unlink()

        return orig_size, webp_size, False

    except Exception as exc:
        print(f"  [ERROR] {src}: {exc}", file=sys.stderr)
        return src.stat().st_size, src.stat().st_size, False


def update_references(root: Path, dry_run: bool) -> int:
    """
    Replace every occurrence of  `something.png` / `.jpg` / etc. with
    `something.webp` inside all source files.
    Returns number of files changed.
    """
    ext_pattern = r"\.(png|jpg|jpeg|gif|bmp|tiff|tif)"
    changed = 0

    source_files = []
    for scan_dir in SCAN_DIRS:
        d = root / scan_dir
        if d.is_dir():
            for ext in SOURCE_EXTENSIONS:
                source_files.extend(d.rglob(f"*{ext}"))

    for sf in source_files:
        try:
            original = sf.read_text(encoding="utf-8", errors="replace")
        except Exception:
            continue

        updated = re.sub(ext_pattern, ".webp", original, flags=re.IGNORECASE)

        if updated != original:
            if dry_run:
                print(f"  [DRY] Would update refs in: {sf.relative_to(root)}")
            else:
                sf.write_text(updated, encoding="utf-8")
                print(f"  Updated refs in: {sf.relative_to(root)}")
            changed += 1

    return changed


# ── Main ───────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="Convert project images to WebP")
    parser.add_argument("--dry-run",          action="store_true", help="Preview only, no changes")
    parser.add_argument("--delete-originals", action="store_true", help="Delete original files after conversion")
    parser.add_argument("--root",             default=".",         help="Project root (default: current dir)")
    args = parser.parse_args()

    root = Path(args.root).resolve()
    print(f"Project root : {root}")
    print(f"Dry run      : {args.dry_run}")
    print(f"Delete orig  : {args.delete_originals}")
    print()

    # ── 1. Collect all images ─────────────────────────────────────────────────
    image_files = []
    for scan_dir in SCAN_DIRS:
        d = root / scan_dir
        if not d.is_dir():
            continue
        for ext in IMAGE_EXTENSIONS:
            image_files.extend(d.rglob(f"*{ext}"))
            image_files.extend(d.rglob(f"*{ext.upper()}"))

    image_files = sorted(set(image_files))
    print(f"Found {len(image_files)} raster image(s) to process\n")

    # ── 2. Convert ────────────────────────────────────────────────────────────
    total_orig = 0
    total_webp = 0
    converted_paths = []
    skipped = 0

    for img_path in image_files:
        rel = img_path.relative_to(root)
        orig_bytes, webp_bytes, was_skipped = convert_image(
            img_path, args.dry_run, args.delete_originals
        )
        total_orig += orig_bytes

        if was_skipped:
            skipped += 1
            total_webp += webp_bytes
            continue

        total_webp += webp_bytes
        converted_paths.append(img_path)

        if not args.dry_run:
            saving_pct = (1 - webp_bytes / orig_bytes) * 100 if orig_bytes else 0
            saved_kb   = (orig_bytes - webp_bytes) / 1024
            print(f"  OK  {rel.name:<52} "
                  f"{orig_bytes/1024:>8.1f} KB  ->  {webp_bytes/1024:>8.1f} KB  "
                  f"({saving_pct:+.1f}%  saved {saved_kb:.1f} KB)")

    # ── 3. Update source references ───────────────────────────────────────────
    print(f"\n{'-'*70}")
    print("Updating source-file references ...")
    files_changed = update_references(root, args.dry_run)
    print(f"  {files_changed} source file(s) updated\n")

    # ── 4. Summary ────────────────────────────────────────────────────────────
    total_saved    = total_orig - total_webp
    total_saved_mb = total_saved / (1024 * 1024)
    saving_pct     = (total_saved / total_orig * 100) if total_orig else 0

    print(f"{'='*70}")
    print(f"  Converted  : {len(converted_paths)} image(s)")
    print(f"  Skipped    : {skipped} (already WebP)")
    print(f"  Orig size  : {total_orig  / (1024*1024):.2f} MB")
    print(f"  WebP size  : {total_webp  / (1024*1024):.2f} MB")
    print(f"  Saved      : {total_saved_mb:.2f} MB  ({saving_pct:.1f}%)")
    print(f"{'='*70}")

    if args.dry_run:
        print("\n  Dry-run mode -- no files were changed.")
    else:
        print("\n  Done! Re-run with --delete-originals to remove original files.")


if __name__ == "__main__":
    main()
