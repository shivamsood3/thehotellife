"use client";

import { useEffect } from "react";

export default function PWARegistration() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    // Development reuses file names, so an offline copy would show old styles.
    if (process.env.NODE_ENV !== "production") {
      const wasControlled = Boolean(navigator.serviceWorker.controller);
      const clear = async () => {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((item) => item.unregister()));
        await Promise.all((await caches.keys()).map((key) => caches.delete(key)));
        if (wasControlled) window.location.reload();
      };
      clear().catch(() => {});
      return;
    }

    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        // Installation remains optional; a registration failure must never
        // interfere with reading the site.
      });
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });

    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
