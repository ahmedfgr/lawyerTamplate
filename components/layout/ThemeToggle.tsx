"use client";

import { useTheme } from "../providers/ThemeProvider";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-brand-blue/5 hover:bg-brand-blue/10 dark:bg-white/10 dark:hover:bg-white/20 transition-soft text-[var(--foreground)]"
            aria-label="Toggle Theme"
        >
            {theme === "light" ? (
                <Moon className="w-5 h-5" />
            ) : (
                <Sun className="w-5 h-5" />
            )}
        </button>
    );
}
