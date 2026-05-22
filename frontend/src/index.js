import React from "react";
import ReactDOM from "react-dom/client";
import { initStableViewport } from "@/lib/stableViewport";
import "@/index.css";
import App from "@/App";

initStableViewport();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
