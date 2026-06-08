"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // 1. Dapatkan preferensi tema tersimpan atau sistem default
    const savedTheme = localStorage.getItem("vidiomate-theme") as "light" | "dark" | null;
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
    setTheme(initialTheme);
    
    // Set class dark pada document.documentElement
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("vidiomate-theme", nextTheme);

    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Mencegah hydration mismatch dengan merender placeholder pasif selama pemuatan awal server
  if (!mounted) {
    return (
      <div className="w-14 h-8 bg-slate-100 rounded-full border border-slate-200/50 p-1 flex items-center justify-between opacity-50 select-none pointer-events-none">
        <div className="w-6 h-6 rounded-full bg-slate-300" />
      </div>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Dark/Light Mode"
      className="w-14 h-8 bg-slate-100 dark:bg-[#1e293b] rounded-full p-1 flex items-center justify-between relative cursor-pointer select-none transition-colors duration-500 border border-slate-200/50 dark:border-slate-800/80 shadow-inner group shrink-0"
    >
      {/* Sun Icon (Track kiri) */}
      <div className="flex items-center justify-center w-6 h-6 z-10 pl-0.5 text-slate-400 dark:text-slate-500 group-hover:text-amber-500 transition-colors duration-300">
        <Sun className="w-3.5 h-3.5" />
      </div>

      {/* Moon Icon (Track kanan) */}
      <div className="flex items-center justify-center w-6 h-6 z-10 pr-0.5 text-slate-400 dark:text-slate-500 group-hover:text-[#C8A96B] transition-colors duration-300">
        <Moon className="w-3.5 h-3.5" />
      </div>

      {/* Sliding Active Knob */}
      <div
        className={`absolute w-6 h-6 rounded-full bg-gradient-to-br from-[#C8A96B] to-[#b39559] dark:from-[#d9be82] dark:to-[#C8A96B] shadow-md transform transition-transform duration-500 ease-out flex items-center justify-center z-20 ${
          theme === "dark" ? "translate-x-6" : "translate-x-0"
        }`}
      >
        {theme === "light" ? (
          <Sun className="w-3.5 h-3.5 text-white animate-[spin_8s_linear_infinite]" />
        ) : (
          <Moon className="w-3.5 h-3.5 text-slate-900 animate-[pulse_3s_ease-in-out_infinite]" />
        )}
      </div>
    </button>
  );
}
