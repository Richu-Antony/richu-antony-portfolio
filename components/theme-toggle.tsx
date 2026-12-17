"use client";

import { useEffect, useState } from "react";
import { Switch } from "@base-ui/react/switch";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div className="theme-toggle">
      <Sun size={15} aria-hidden="true" />
      <Switch.Root
        checked={isDark}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        disabled={!mounted}
        aria-label="Dark mode"
        className="theme-switch"
      >
        <Switch.Thumb className="theme-switch-thumb" />
      </Switch.Root>
      <Moon size={15} aria-hidden="true" />
    </div>
  );
}
