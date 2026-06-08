"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

import { usePathname } from "next/navigation";
import { logout } from "../actions/auth";

export default function MobileSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const getLinkClass = (path: string) => {
    const isActive = pathname === path || pathname.startsWith(`${path}/`);
    const isDashboardActive = path === "/dashboard" && pathname === "/dashboard";
    const base = "flex items-center gap-3.5 px-5 py-4 rounded-2xl font-medium text-sm transition-all duration-300 group";
    
    if ((path === "/dashboard" && isDashboardActive) || (path !== "/dashboard" && isActive)) {
      return `${base} bg-slate-900 dark:bg-slate-800 text-white shadow-md`;
    }
    return `${base} text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-slate-200`;
  };

  const getIconClass = (path: string) => {
    const isActive = pathname === path || pathname.startsWith(`${path}/`);
    const isDashboardActive = path === "/dashboard" && pathname === "/dashboard";
    if ((path === "/dashboard" && isDashboardActive) || (path !== "/dashboard" && isActive)) {
      return "w-5 h-5 text-[#C8A96B] shrink-0";
    }
    return "w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300 shrink-0 transition-colors duration-300";
  };

  return (
    <>
      {/* HAMBURGER BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="bg-card-bg border border-card-border p-3 rounded-2xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer text-slate-700 dark:text-slate-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="currentColor"
          className="w-6 h-6 text-slate-700 dark:text-slate-200"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5m-16.5 5.25h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>

      {/* OVERLAY */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 ease-in-out ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* SIDEBAR */}
      <aside
        style={{
          transitionProperty: "transform, background-color, border-color",
          transitionDuration: "350ms",
          transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        className={`fixed top-0 left-0 h-full w-72 bg-card-bg border-r border-card-border z-50 shadow-2xl transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="logo"
                width={50}
                height={50}
                className="object-contain"
              />

              <div>
                <h1 className="text-2xl font-light text-slate-900 dark:text-white">
                  Vidio
                  <span className="italic text-[#C8A96B]">mate</span>
                </h1>

                <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8A96B]">
                  Wedding Production
                </p>
              </div>
            </div>

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setOpen(false)}
              className="text-2xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* MENU */}
          <nav className="flex flex-col gap-3">
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className={getLinkClass("/dashboard")}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={getIconClass("/dashboard")}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
              <span>Dashboard</span>
            </Link>

            <Link
              href="/new"
              onClick={() => setOpen(false)}
              className={getLinkClass("/new")}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={getIconClass("/new")}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              <span>Tambah Project</span>
            </Link>

            <Link
              href="/calendar"
              onClick={() => setOpen(false)}
              className={getLinkClass("/calendar")}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={getIconClass("/calendar")}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
              </svg>
              <span>Calendar</span>
            </Link>

            <Link
              href="/clients"
              onClick={() => setOpen(false)}
              className={getLinkClass("/clients")}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={getIconClass("/clients")}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
              </svg>
              <span>Clients</span>
            </Link>

            <Link
              href="/settings"
              onClick={() => setOpen(false)}
              className={getLinkClass("/settings")}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={getIconClass("/settings")}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.828c-.293.241-.438.613-.43 1.006.004.053.006.107.006.162.004.053.006.107.006.162-.008.393.137.765.43 1.006l1.003.828c.4.33.513.882.26 1.43l-1.297 2.247a1.125 1.125 0 0 1-1.37.49l-1.216-.456c-.356-.133-.751-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.003-.827c.293-.241.44-.614.431-1.007a6.744 6.744 0 0 1-.006-.325c.009-.393-.138-.766-.431-1.007l-1.003-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.49l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
              <span>Settings</span>
            </Link>

            <form action={logout}>
              <button
                type="submit"
                onClick={() => setOpen(false)}
                className="w-full flex items-center gap-3.5 px-5 py-4 rounded-2xl font-medium text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition cursor-pointer text-left"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5 text-red-400 group-hover:text-red-600 shrink-0 transition-colors duration-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                </svg>
                <span>Logout</span>
              </button>
            </form>
          </nav>

          {/* THEME TOGGLE (Tampilan) */}
          <div className="mt-5 pt-5 border-t border-card-border flex items-center justify-between shrink-0 mb-6">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold tracking-widest uppercase">Tampilan</span>
            <ThemeToggle />
          </div>

          {/* FOOTER */}
          <div className="mt-auto">
            <div className="bg-slate-900 dark:bg-slate-800 rounded-3xl p-6 text-white border border-transparent dark:border-slate-700/50">
              <p className="text-sm text-slate-300">Mobile Menu</p>

              <h2 className="text-4xl font-light mt-3">♡</h2>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
