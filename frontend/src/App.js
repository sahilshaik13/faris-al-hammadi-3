import "@/App.css";
import "@/index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AlQudwahReel from "@/pages/AlQudwahReel";
import { Toaster } from "@/components/ui/sonner";

function App() {
    return (
        <div className="App bg-background text-foreground min-h-screen">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<AlQudwahReel />} />
                </Routes>
            </BrowserRouter>
            <Toaster />
        </div>
    );
}

export default App;
