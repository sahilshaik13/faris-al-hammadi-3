import "@/App.css";
import "@/index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AlQudwahReel from "@/pages/AlQudwahReel";
import { Toaster } from "@/components/ui/sonner";
import LoadingScreen from "@/components/LoadingScreen";
import useStartupPreload from "@/hooks/useStartupPreload";

function App() {
    const ready = useStartupPreload();

    return (
        <div className="App bg-background text-foreground min-h-screen">
            {!ready ? (
                <LoadingScreen />
            ) : (
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<AlQudwahReel />} />
                    </Routes>
                </BrowserRouter>
            )}
            <Toaster />
        </div>
    );
}

export default App;
