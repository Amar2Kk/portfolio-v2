"use client";

import { useEffect } from "react";
import { Toaster as DingToaster, toast } from "@yusufceng1z/ding-react";
import { useTheme } from "next-themes";

/** Ding's toaster, kept in step with the site's light/dark switch rather
 * than only the OS setting, with its soft synthesized chime on. Fire toasts
 * with `toast` from the same package. */
export function Toaster() {
  const { resolvedTheme } = useTheme();
  const theme =
    resolvedTheme === "dark" || resolvedTheme === "light"
      ? resolvedTheme
      : "system";

  useEffect(() => {
    toast.configure({ sound: true, volume: 0.4 });
  }, []);

  return <DingToaster position="top-center" theme={theme} />;
}
