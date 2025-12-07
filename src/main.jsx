import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// A linha do index.css sumiu!
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);