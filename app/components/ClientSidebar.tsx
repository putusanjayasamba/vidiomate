import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import { logout } from "../actions/auth";

interface ClientSidebarProps {
  activePage: "moments" | "settings";
  clientName?: string;
  projectsCount?: number;
}

export default function ClientSidebar({
  activePage,
  clientName,
  projectsCount,
}: ClientSidebarProps) {
  const getLinkClass = (pageName: typeof activePage) => {
    const base = "flex items-center gap-3.5 px-5 py-3.5 rounded-2xl font-medium text-sm transition-all duration-300 group";
    if (activePage === pageName) {
      return `${base} bg-slate-900 dark:bg-slate-800 text-white shadow-md shadow-slate-900/10 dark:shadow-none`;
    }
    return `${base} text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-slate-200`;
  };

  const getIconClass = (pageName: typeof activePage) => {
    if (activePage === pageName) {
      return "w-5 h-5 text-[#C8A96B] shrink-0";
    }
    return "w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300 shrink-0 transition-colors duration-300";
  };

  return (
    <aside className="hidden lg:flex w-64 bg-[var(--sidebar-bg)] border-r border-[var(--card-border)] px-6 py-8 flex-col shadow-sm fixed h-full z-10 transition-colors duration-500">
      {/* LOGO */}
      <div className="flex flex-col items-center text-center mb-12">
        <Image
          src="/logo.png"
          alt="Vidiomate Logo"
          width={90}
          height={90}
          className="object-contain mb-4"
          priority
        />

        <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A96B] font-semibold">
          Wedding Production
        </p>

        <h1 className="text-3xl font-light text-slate-900 dark:text-white mt-2">
          Vidio
          <span className="italic text-[#C8A96B]">mate</span>
        </h1>
      </div>

      {/* MENU */}
      <nav className="flex flex-col gap-2">
        {/* My Moments */}
        <Link href="/client-dashboard" className={getLinkClass("moments")}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={getIconClass("moments")}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
          <span>My Moments</span>
        </Link>

        {/* Settings */}
        <Link href="/client-dashboard/settings" className={getLinkClass("settings")}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={getIconClass("settings")}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.828c-.293.241-.438.613-.43 1.006.004.053.006.107.006.162.004.053.006.107.006.162-.008.393.137.765.43 1.006l1.003.828c.4.33.513.882.26 1.43l-1.297 2.247a1.125 1.125 0 0 1-1.37.49l-1.216-.456c-.356-.133-.751-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.003-.827c.293-.241.44-.614.431-1.007a6.744 6.744 0 0 1-.006-.325c.009-.393-.138-.766-.431-1.007l-1.003-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.49l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          </svg>
          <span>Settings</span>
        </Link>

        {/* Logout */}
        <form action={logout}>
          <button
            type="submit"
            className="w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl font-medium text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all duration-300 group text-left cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5 text-red-400 group-hover:text-red-600 dark:group-hover:text-red-400 shrink-0 transition-colors duration-300">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
            </svg>
            <span>Logout</span>
          </button>
        </form>
      </nav>

      {/* THEME TOGGLE (Tampilan) */}
      <div className="mt-5 pt-5 border-t border-[var(--card-border)] flex items-center justify-between shrink-0">
        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold tracking-widest uppercase">Tampilan</span>
        <ThemeToggle />
      </div>

      {/* FOOTER - CLIENT INFO */}
      {clientName && (
        <div className="mt-auto pt-6">
          <div className="bg-slate-900 dark:bg-slate-800/80 rounded-3xl p-6 text-white border border-transparent dark:border-slate-700/50 shadow-xl relative overflow-hidden group transition-all duration-500">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#C8A96B]/10 rounded-full blur-xl -mr-6 -mt-6"></div>
            <p className="text-xs text-slate-300 dark:text-slate-400 font-medium tracking-wide relative z-10">
              {projectsCount !== undefined ? "My Projects" : "Client Profile"}
            </p>
            <h2 className="text-xl font-light mt-3 truncate relative z-10">
              {projectsCount !== undefined ? projectsCount : clientName}
            </h2>
          </div>
        </div>
      )}
    </aside>
  );
}
