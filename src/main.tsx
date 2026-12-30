import { BrowserRouter, Routes, Route } from "react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
//import App from './App.tsx'
import App from "./react-virtual";
import Sky from "./Sky";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <StrictMode>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/:sky" element={<Sky />} />
      </Routes>
    </StrictMode>
    ,
  </BrowserRouter>,
);
