import "@/App.css";
import "@/index.css";
import { useEffect, useMemo } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { scheduleScrollTriggerRefresh } from '@/lib/scrollTriggerRefresh';
import AlQudwahReel from "@/pages/AlQudwahReel";
import { Toaster } from "@/components/ui/sonner";
import LoadingScreen from "@/components/LoadingScreen";
import useStartupPreload from "@/hooks/useStartupPreload";
import BookingProvider from "@/components/booking/BookingProvider";

function App() {
    const preload = useStartupPreload();

    // V5 is a landing page — no GSAP scroll-pin scenes fire,
    // so ready is driven purely by asset preload completion.
    const ready = preload.ready;

    const loadingProgress = useMemo(() => {
        if (ready) return 100;
        return Math.min(99, preload.progress);
    }, [preload.progress, ready]);

    const loadingStage = useMemo(() => {
        if (!preload.ready) return preload.stage;
        return 'Ready';
    }, [preload.ready, preload.stage]);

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
