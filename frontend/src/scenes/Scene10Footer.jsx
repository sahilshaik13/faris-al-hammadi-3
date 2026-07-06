import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, Mail, ArrowUpRight } from 'lucide-react';

/**
 * Scene 10 — Footer
 * Quiet, deliberate close. Brand mantra, links, Arabic accent, sign-off.
 */
export const Scene10Footer = ({ onNavigate }) => {
    return (
        <section
            className="scene scene-fit scene-fit-all relative bg-[#070707] flex flex-col pb-8 sm:pb-10 md:pb-12"
            aria-label="Footer"
            data-testid="scene-footer"
        >
            <div className="absolute inset-0 pattern-islamic opacity-25 pointer-events-none" />
            <div className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[60vmin] h-[60vmin] rounded-full bg-primary/8 blur-[140px] max-lg:perf-soft-blur pointer-events-none" aria-hidden />

            <div className="flex flex-col justify-start px-5 md:px-12 pt-3 sm:pt-3 pb-1 md:pt-4 md:pb-1">
                <div className="border-t border-[hsl(0_0%_100%/0.06)] pt-3 sm:pt-4 md:pt-4 max-w-7xl mx-auto w-full">
                    <div className="grid grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_repeat(4,minmax(0,1fr))] gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-7 lg:gap-x-8 lg:gap-y-6 items-start">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.35 }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                            className="col-span-2 lg:col-span-1 flex flex-col items-center text-center lg:pr-0 lg:pt-0.5"
                            aria-label="Build the Man"
                            data-testid="scene-build-the-man"
                        >
                            <p className="font-arabic text-gold text-sm sm:text-base leading-none mb-1.5 sm:mb-2">
                                القدوة
                            </p>
                            <p className="font-display text-foreground/90 text-base sm:text-lg lg:text-xl leading-snug font-light tracking-tight">
                                <span className="block">Build the man</span>
                                <span className="block text-foreground/55">the world needs.</span>
                            </p>
                            <p className="font-arabic text-gold/85 text-[0.65rem] sm:text-xs leading-relaxed mt-1.5 sm:mt-2">
                                القدوة في العمل لا في الكلام
                            </p>
                        </motion.div>

                        <FooterCol title="Classes">
                    <FooterLink onClick={() => onNavigate?.(5)}>Character Building</FooterLink>
                    <FooterLink onClick={() => onNavigate?.(5)}>Life Skills</FooterLink>
                    <FooterLink onClick={() => onNavigate?.(3)}>Retreat with Faris</FooterLink>
                    <FooterLink onClick={() => onNavigate?.(5)}>Private Consult</FooterLink>
                    <FooterLink onClick={() => onNavigate?.(5)}>Online Courses</FooterLink>
                </FooterCol>

                <FooterCol title="Path">
                    <FooterLink onClick={() => onNavigate?.(8)}>The Man</FooterLink>
                    <FooterLink onClick={() => onNavigate?.(6)}>The Method</FooterLink>
                    <FooterLink onClick={() => onNavigate?.(7)}>Voices</FooterLink>
                    <FooterLink onClick={() => onNavigate?.(1)}>Walk the Path</FooterLink>
                </FooterCol>

                <FooterCol title="Connect">
                    <FooterLink href="#">Newsletter <ArrowUpRight size={12} className="ml-1 opacity-70" /></FooterLink>
                    <FooterLink href="mailto:hello@al-qudwah.com">
                        <Mail size={14} className="mr-2 opacity-80" /> hello@al-qudwah.com
                    </FooterLink>
                </FooterCol>

                <FooterCol title={<span className="font-arabic text-gold">تابع</span>}>
                    <FooterLink href="#">
                        <Instagram size={14} className="mr-2 opacity-80" /> Instagram
                    </FooterLink>
                    <FooterLink href="#">
                        <Youtube size={14} className="mr-2 opacity-80" /> YouTube
                    </FooterLink>
                </FooterCol>
                    </div>
                </div>
            </div>

            {/* Bottom — Brand mark + copyright */}
            <div className="border-t border-[hsl(0_0%_100%/0.06)] px-5 md:px-12 py-2 sm:py-3 pb-[max(2rem,env(safe-area-inset-bottom,0px))] sm:pb-[max(2.5rem,env(safe-area-inset-bottom,0px))] flex flex-col md:flex-row items-center justify-between gap-2 max-w-7xl mx-auto w-full">
                <button
                    onClick={() => onNavigate?.(1)}
                    className="flex items-center gap-3 group"
                    data-testid="footer-logo"
                >
                    <span className="w-7 h-7 rounded-md bg-primary/15 border border-primary/30 grid place-items-center group-hover:bg-primary/25 transition-colors">
                        <span className="block w-2 h-2 rounded-full bg-primary shadow-glow" />
                    </span>
                    <span className="font-display font-semibold text-foreground/90 text-sm">
                        Al-Qudwah
                    </span>
                    <span className="font-arabic text-gold/70 text-base">القدوة</span>
                </button>

                <div className="font-display text-[0.65rem] tracking-[0.3em] uppercase text-foreground/45">
                    © {new Date().getFullYear()} · Faris Al Hammadi · Built with intention
                </div>
            </div>
        </section>
    );
};

const FooterCol = ({ title, children }) => (
    <div>
        <div className="font-display text-[0.6rem] sm:text-[0.65rem] tracking-[0.4em] uppercase text-foreground/40 mb-3">
            {title}
        </div>
        <ul className="flex flex-col gap-2">{children}</ul>
    </div>
);

const FooterLink = ({ children, onClick, href }) => {
    const cls =
        'flex items-center font-display text-foreground/70 hover:text-foreground transition-colors text-xs sm:text-sm';
    if (href) {
        return (
            <li>
                <a href={href} className={cls}>
                    {children}
                </a>
            </li>
        );
    }
    return (
        <li>
            <button onClick={onClick} className={cls + ' text-left'}>
                {children}
            </button>
        </li>
    );
};

export default Scene10Footer;
