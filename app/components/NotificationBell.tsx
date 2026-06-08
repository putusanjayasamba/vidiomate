"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface NotificationBellProps {
  projects: any[];
}

export default function NotificationBell({ projects }: NotificationBellProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Tutup dropdown jika mengklik di luar area komponen
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const hasNotifications = projects.length > 0;

  return (
    <div className="relative z-30" ref={dropdownRef}>
      {/* TOMBOL LONCENG */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-card-bg border border-card-border p-3.5 rounded-2xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer text-slate-700 dark:text-slate-200 focus:outline-none flex items-center justify-center"
        aria-label="Notifikasi Pengingat"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="currentColor"
          className="w-5.5 h-5.5 text-slate-700 dark:text-slate-200"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
          />
        </svg>

        {/* BULATAN GLOWING MERAH (BADGE) */}
        {hasNotifications && (
          <span className="absolute top-2 right-2 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-white dark:border-slate-900"></span>
          </span>
        )}
      </button>

      {/* DROPDOWN MENU */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 bg-card-bg rounded-[2rem] border border-card-border shadow-2xl p-6 transition-all duration-300 ease-out animate-in fade-in slide-in-from-top-2">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-card-border pb-3.5 mb-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              Reminder Jadwal
            </h3>
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 uppercase tracking-widest">
              H-1 Event
            </span>
          </div>

          {/* List of tomorrow's events */}
          <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
            {hasNotifications ? (
              projects.map((project) => (
                <div
                  key={project.id}
                  className="group/item flex flex-col p-4.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 hover:bg-[#C8A96B]/5 dark:hover:bg-[#C8A96B]/5 border border-slate-100 dark:border-slate-800/50 hover:border-[#C8A96B]/30 dark:hover:border-[#C8A96B]/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-tight truncate">
                      {project.client_name}
                    </span>
                    <span className="text-[9px] shrink-0 font-bold px-2 py-0.5 bg-red-500/10 text-red-500 rounded-full uppercase tracking-widest animate-pulse">
                      Besok
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-[#C8A96B] uppercase tracking-widest mb-3 block">
                    {project.service_type}
                  </span>
                  
                  <div className="flex gap-2">
                    <Link
                      href={`/edit/${project.id}`}
                      onClick={() => setIsOpen(false)}
                      className="flex-1 text-center py-2 bg-slate-900 dark:bg-slate-800 text-white hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] rounded-xl text-xs font-semibold transition-all duration-300 shadow-sm"
                    >
                      Kelola Job
                    </Link>
                    {project.client_phone && (
                      <a
                        href={`https://wa.me/${project.client_phone.replace(/[^0-9]/g, "").replace(/^0/, "62")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 bg-green-500/10 hover:bg-green-500/20 text-green-600 dark:text-green-400 rounded-xl text-xs font-semibold transition-all duration-300 flex items-center justify-center border border-green-500/20"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center flex flex-col items-center justify-center">
                <span className="text-3xl mb-2.5">☕</span>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Semua aman & tenang</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                  Tidak ada jadwal acara pernikahan untuk hari esok.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
