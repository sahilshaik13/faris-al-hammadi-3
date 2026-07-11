import "@/App.css";
import "@/index.css";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { scheduleScrollTriggerRefresh } from '@/lib/scrollTriggerRefresh';
import AlQudwahReel from "@/pages/AlQudwahReel";
import { Toaster } from "@/components/ui/sonner";
import LoadingScreen from "@/components/LoadingScreen";
import useStartupPreload from "@/hooks/useStartupPreload";
import BookingProvider from "@/components/booking/BookingProvider";

function App() {
    const ready = useStartupPreload();

    useEffect(() => {
        if (!ready) return;
        scheduleScrollTriggerRefresh(120);
    }, [ready]);

    return (
        <BookingProvider>
            <div className="App bg-background text-foreground min-h-screen">
                {!ready ? (
                    <LoadingScreen />
                ) : (
                    <BrowserRouter basename={process.env.PUBLIC_URL || "/"}>
                        <Routes>
                            <Route path="/" element={<AlQudwahReel key="reel" />} />
                        </Routes>
                    </BrowserRouter>
                )}
                <Toaster />
            </div>
        </BookingProvider>
    );
}

export default App;
