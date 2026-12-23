import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Capacitor } from "@capacitor/core";
import "./index.css";
import { App } from "./App";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    if (Capacitor.isNativePlatform()) {
      // Native APK already bundles all assets locally; purge any old SW/cache
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((r) => void r.unregister()))
        .catch(() => {});
      if ("caches" in window) {
        caches
          .keys()
          .then((keys) => keys.forEach((k) => void caches.delete(k)))
          .catch(() => {});
      }
    } else {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Non-fatal in dev or restricted frames
      });
    }
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
