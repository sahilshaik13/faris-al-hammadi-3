import "@/App.css";
import "@/index.css";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AlQudwahReel from "@/pages/AlQudwahReel";
import { Toaster } from "@/components/ui/sonner";
import LoadingScreen from "@/components/LoadingScreen";
import useStartupPreload from "@/hooks/useStartupPreload";
import useZoomLock from "@/hooks/useZoomLock";

function App() {
    const ready = useStartupPreload();
    useZoomLock();

    useEffect(() => {
        if (!ready) return;
        const id = requestAnimationFrame(() => ScrollTrigger.refresh());
        const t = setTimeout(() => ScrollTrigger.refresh(), 600);
        return () => {
            cancelAnimationFrame(id);
            clearTimeout(t);
        };
    }, [ready]);

    return (
        <div className="App bg-background text-foreground min-h-screen">
            {!ready ? (
                <LoadingScreen />
            ) : (
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<AlQudwahReel key="reel" />} />
                    </Routes>
                </BrowserRouter>
            )}
            <Toaster />
        </div>
    );
}

export default App;
