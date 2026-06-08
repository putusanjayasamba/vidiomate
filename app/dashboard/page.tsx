import Link from "next/link";
import Image from "next/image";
import { getProjects, deleteProject, getTomorrowProjects } from "../actions";
import MobileSidebar from "../components/MobileSidebar";
import SearchInput from "../components/SearchInput";
import Sidebar from "../components/Sidebar";
import { logout } from "../actions/auth";
import NotificationBell from "../components/NotificationBell";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const query = (resolvedParams?.query as string) || "";
  const projects = await getProjects(query);
  const tomorrowProjects = await getTomorrowProjects();

  return (
    <main className="min-h-screen bg-background flex transition-colors duration-500">
      {/* SIDEBAR */}
      <Sidebar activePage="dashboard" bottomCardLabel="Active Projects" bottomCardValue={projects.length} />

      {/* CONTENT */}
      <section className="flex-1 lg:ml-64 px-4 sm:px-6 lg:px-8 py-6">
        {/* MOBILE TOPBAR */}
        <div className="lg:hidden flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <MobileSidebar />

            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="logo"
                width={42}
                height={42}
                className="object-contain"
              />

              <h1 className="text-xl font-light text-slate-900 dark:text-white">
                Vidio
                <span className="italic text-[#C8A96B]">mate</span>
              </h1>
            </div>
          </div>

          <NotificationBell projects={tomorrowProjects} />
        </div>

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
          <div>
            <p className="text-sm text-slate-400 dark:text-slate-500">Welcome Back</p>

            <h2 className="text-3xl sm:text-4xl font-light text-slate-900 dark:text-white mt-1">
              Dashboard
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <SearchInput />
            <div className="hidden lg:block">
              <NotificationBell projects={tomorrowProjects} />
            </div>

            <Link
              href="/new"
              className="w-full sm:w-auto bg-slate-900 dark:bg-slate-800 text-white px-6 py-3.5 rounded-2xl hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] transition text-center shadow-md font-medium text-sm flex items-center justify-center cursor-pointer shrink-0"
            >
              + Daftarkan Momen
            </Link>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
          
          {/* Card 1: Total Projects */}
          <div className="bg-card-bg p-6 rounded-[2rem] shadow-sm border border-card-border flex items-center justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group">
            <div>
              <p className="text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-widest">Total Projects</p>
              <h2 className="text-3xl font-light text-slate-800 dark:text-slate-100 mt-2">{projects.length}</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C8A96B]/15 to-[#C8A96B]/5 flex items-center justify-center text-[#C8A96B] border border-[#C8A96B]/10 group-hover:scale-105 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6.878V6a2.25 2.25 0 0 1 2.25-2.25h7.5A2.25 2.25 0 0 1 18 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 0 0 4.5 9v.878m13.5-3A2.25 2.25 0 0 1 19.5 9v.878m0 0a2.246 2.246 0 0 0-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0 1 21 12v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6a2.25 2.25 0 0 1 1.5-2.122m13.5 0v.878m-12 0V12" />
              </svg>
            </div>
          </div>

          {/* Card 2: In Progress */}
          <div className="bg-card-bg p-6 rounded-[2rem] shadow-sm border border-card-border flex items-center justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group">
            <div>
              <p className="text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-widest">In Progress</p>
              <h2 className="text-3xl font-light text-slate-800 dark:text-slate-100 mt-2">
                {projects.filter(
                  (p: any) => !["selesai", "done"].includes(p.status.toLowerCase()),
                ).length}
              </h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/15 to-amber-500/5 flex items-center justify-center text-amber-500 border border-amber-500/10 group-hover:scale-105 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
            </div>
          </div>

          {/* Card 3: Completed */}
          <div className="bg-card-bg p-6 rounded-[2rem] shadow-sm border border-card-border flex items-center justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group">
            <div>
              <p className="text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-widest">Completed</p>
              <h2 className="text-3xl font-light text-slate-800 dark:text-slate-100 mt-2">
                {projects.filter(
                  (p: any) => ["selesai", "done"].includes(p.status.toLowerCase()),
                ).length}
              </h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-emerald-500/5 flex items-center justify-center text-emerald-600 border border-emerald-500/10 group-hover:scale-105 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
              </svg>
            </div>
          </div>

          {/* Card 4: Wedding Moments */}
          <div className="bg-slate-900 dark:bg-slate-800/80 p-6 rounded-[2rem] shadow-sm border border-slate-800 dark:border-slate-700/50 flex items-center justify-between hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] hover:shadow-[0_12px_40px_rgba(200,169,107,0.2)] hover:-translate-y-0.5 transition-all duration-500 group cursor-default">
            <div>
              <p className="text-slate-400 group-hover:text-slate-100 text-[10px] font-bold uppercase tracking-widest transition-colors duration-500">Wedding Moments</p>
              <h2 className="text-3xl font-light text-[#C8A96B] group-hover:text-white mt-2 transition-colors duration-500">♡</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/10 group-hover:bg-white/20 flex items-center justify-center text-[#C8A96B] group-hover:text-white border border-[#C8A96B]/20 group-hover:border-white/30 group-hover:scale-105 transition-all duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
            </div>
          </div>

        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
          {projects && projects.length > 0 ? (
            projects.map((project: any) => (
              <div
                key={project.id}
                className="bg-card-bg p-6 rounded-[2rem] shadow-sm hover:shadow-[0_12px_40px_rgba(200,169,107,0.12)] dark:hover:shadow-[0_12px_40px_rgba(200,169,107,0.16)] border border-card-border flex flex-col hover:-translate-y-1.5 transition-all duration-500 ease-out group"
              >
                <div className="flex justify-between items-center mb-6">
                  <div
                    className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest
                    ${
                      ["selesai", "done"].includes(project.status.toLowerCase())
                        ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300"
                        : project.status.toLowerCase() === "editing"
                          ? "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-300"
                          : "bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {project.status}
                  </div>

                  <p className="text-xs text-slate-400 dark:text-slate-500 italic">
                    {project.event_date}
                  </p>
                </div>

                <div className="flex-1">
                  <h2 className="text-xl font-medium text-slate-800 dark:text-slate-100 mb-2">
                    {project.client_name}
                  </h2>

                  <p className="text-xs uppercase tracking-[0.2em] text-[#C8A96B] mb-5">
                    {project.service_type}
                  </p>

                  {project.drive_link && (
                    <a
                      href={project.drive_link}
                      target="_blank"
                      className="flex items-center justify-center w-full py-3 bg-[#fbfbfa] dark:bg-slate-800/80 hover:bg-[#fffdf8] dark:hover:bg-[#C8A96B]/10 text-slate-700 dark:text-slate-300 hover:text-[#C8A96B] rounded-2xl border border-slate-100 dark:border-slate-700/50 hover:border-[#C8A96B]/60 transition-all duration-300 text-sm font-medium shadow-sm hover:shadow-md"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-4 h-4 mr-2 text-[#C8A96B] transition-transform duration-500 group-hover:scale-110">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21l-1.813-5.096L2.096 15 7.187 14.096 9 9l1.813 5.096L16 15l-6.187.904z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.006 5.994L18 9.5l-1.006-3.506L13.5 5l3.494-1.006L18 .5l1.006 3.494L22.5 5l-3.494 1.006z" />
                      </svg>
                      <span>Lihat Hasil</span>
                    </a>
                  )}
                </div>

                <div className="flex gap-3 border-t border-slate-100 dark:border-slate-700/50 pt-5 mt-5">
                  <Link
                    href={`/edit/${project.id}`}
                    className="flex-1 text-center py-3 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 rounded-2xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/30 text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-all duration-300"
                  >
                    Kelola
                  </Link>

                  <form
                    action={async () => {
                      "use server";
                      await deleteProject(project.id);
                    }}
                  >
                    <button className="px-4 py-2.5 text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-all duration-300 flex items-center justify-center rounded-2xl hover:bg-red-50 dark:hover:bg-red-500/10">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                      </svg>
                    </button>
                  </form>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-card-bg rounded-3xl p-16 text-center border border-dashed border-card-border">
              <p className="text-slate-400 italic text-lg">
                "Belum ada cerita indah yang tercatat hari ini..."
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
