import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "react-hot-toast";
import "./i18n";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />

    {/* GLOBAL TOAST SYSTEM */}
    <Toaster
  position="top-center"
  toastOptions={{
    duration: 3000,
    style: {
      fontSize: "14px",
      fontWeight: "500",
      borderRadius: "12px",
      padding: "12px 16px",
    },
    // Modern success styling (Soft green background with dark text)
    success: {
      style: {
        background: "#f0fdf4",
        color: "#166534",
        border: "1px solid #bbf7d0",
      },
      iconTheme: {
        primary: "#16a34a",
        secondary: "#f0fdf4",
      },
    },
    // Modern error styling (Soft red background with dark text)
    error: {
      style: {
        background: "#fef2f2",
        color: "#991b1b",
        border: "1px solid #fee2e2",
      },
      iconTheme: {
        primary: "#dc2626",
        secondary: "#fef2f2",
      },
    },
  }}
/>
    
  </StrictMode>
);