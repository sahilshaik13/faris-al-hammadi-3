import "@/App.css";
import "@/index.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { scheduleScrollTriggerRefresh } from '@/lib/scrollTriggerRefresh';
import AlQudwahReel from "@/pages/AlQudwahReel";
import { Toaster } from "@/components/ui/sonner";
import LoadingScreen from "@/components/LoadingScreen";
import useStartupPreload from "@/hooks/useStartupPreload";
import BookingProvider from "@/components/booking/BookingProvider";

function App() {
    const preload = useStartupPreload();
    const [pinsReady, setPinsReady] = useState(false);
    const [pinCount, setPinCount] = useState(0);
    const seenPinsRef = useRef(new Set());

    useEffect(() => {
        const required = new Set(['classes', 'method']);
        const mark = (scene) => {
            if (!required.has(scene)) return;
            const before = seenPinsRef.current.size;
            seenPinsRef.current.add(scene);
            if (seenPinsRef.current.size !== before) {
                setPinCount(seenPinsRef.current.size);
            }
            if (seenPinsRef.current.size >= required.size) setPinsReady(true);
        };

        const onPinReady = (event) => {
            mark(event?.detail?.scene);
        };

        window.addEventListener('scene-pin-ready', onPinReady);
        return () => window.removeEventListener('scene-pin-ready', onPinReady);
    }, []);

    useEffect(() => {
        if (!preload.ready || pinsReady) return;
        const timeout = setTimeout(() => setPinsReady(true), 6500);
        return () => clearTimeout(timeout);
    }, [preload.ready, pinsReady]);

    const ready = preload.ready && pinsReady;

    const loadingProgress = useMemo(() => {
        const base = preload.progress * 0.7;
        const pinPct = (pinCount / 2) * 30;
        return Math.round(Math.min(100, base + pinPct));
    }, [preload.progress, pinCount]);

    const loadingStage = useMemo(() => {
        if (!preload.ready) return preload.stage;
        if (!pinsReady) return 'Calibrating scenes';
        return 'Ready';
    }, [preload.ready, preload.stage, pinsReady]);

    useEffect(() => {
        if (!ready) return;
        scheduleScrollTriggerRefresh(120);
    }, [ready]);

    useEffect(() => {
        if (!ready) {
            document.documentElement.style.overflow = 'hidden';
            document.body.style.overflow = 'hidden';
        } else {
            document.documentElement.style.removeProperty('overflow');
            document.body.style.removeProperty('overflow');
        }

        return () => {
            document.documentElement.style.removeProperty('overflow');
            document.body.style.removeProperty('overflow');
        };
    }, [ready]);

    return (
        <BookingProvider>
            <div className="App bg-background text-foreground min-h-screen">
                <BrowserRouter basename={process.env.PUBLIC_URL || "/"}>
                    <Routes>
                        <Route path="/" element={<AlQudwahReel appReady={ready} />} />
                    </Routes>
                </BrowserRouter>
                {!ready ? <LoadingScreen progress={loadingProgress} stage={loadingStage} /> : null}
                <Toaster />
            </div>
        </BookingProvider>
    );
}

export default App;


