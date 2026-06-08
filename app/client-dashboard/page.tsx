import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { logout } from "../actions/auth";
import ClientSidebar from "../components/ClientSidebar";
import ClientMobileSidebar from "../components/ClientMobileSidebar";

export default async function ClientDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const clientName = profile?.full_name || user.email;

  // Fetch client projects
  const { data: projectsData } = await supabase
    .from("projects")
    .select("*")
    .ilike("client_name", `%${clientName}%`)
    .order("event_date", { ascending: true });

  const projects = projectsData || [];

  return (
    <main className="min-h-screen bg-background text-foreground flex transition-colors duration-500">
      {/* SIDEBAR */}
      <ClientSidebar activePage="moments" clientName={clientName} projectsCount={projects.length} />

      {/* CONTENT */}
      <section className="flex-1 lg:ml-64 px-4 sm:px-6 lg:px-8 py-6 max-w-6xl mx-auto w-full">
        {/* MOBILE TOPBAR */}
        <div className="lg:hidden flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <ClientMobileSidebar clientName={clientName} />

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
        </div>

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
          <div>
            <p className="text-sm text-slate-400 dark:text-slate-500">Welcome Back,</p>

            <h2 className="text-3xl sm:text-4xl font-light text-slate-900 dark:text-white mt-1">
              {clientName}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/client-dashboard/new"
              className="bg-slate-900 dark:bg-slate-800 text-white px-6 py-3 rounded-2xl hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] transition text-center shadow-md font-medium text-sm flex items-center justify-center cursor-pointer"
            >
              + Daftarkan Momen
            </Link>
          </div>
        </div>


        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <div className="bg-card-bg p-6 rounded-[2rem] shadow-sm border border-card-border">
            <p className="text-slate-400 dark:text-slate-500 text-sm">Total Projects</p>
            <h2 className="text-4xl font-light mt-3 text-slate-800 dark:text-slate-100">{projects.length}</h2>
          </div>

          <div className="bg-card-bg p-6 rounded-[2rem] shadow-sm border border-card-border">
            <p className="text-slate-400 dark:text-slate-500 text-sm">In Progress</p>
            <h2 className="text-4xl font-light mt-3 text-slate-800 dark:text-slate-100">
              {projects.filter(
                (p: any) => !["selesai", "done"].includes(p.status.toLowerCase()),
              ).length}
            </h2>
          </div>

          <div className="bg-card-bg p-6 rounded-[2rem] shadow-sm border border-card-border">
            <p className="text-slate-400 dark:text-slate-500 text-sm">Completed</p>
            <h2 className="text-4xl font-light mt-3 text-slate-800 dark:text-slate-100">
              {projects.filter(
                (p: any) => ["selesai", "done"].includes(p.status.toLowerCase()),
              ).length}
            </h2>
          </div>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects && projects.length > 0 ? (
            projects.map((project: any) => (
              <div
                key={project.id}
                className="bg-card-bg p-6 rounded-[2rem] shadow-sm border border-card-border flex flex-col hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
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

                  {project.drive_link ? (
                    <a
                      href={project.drive_link}
                      target="_blank"
                      className="flex items-center justify-center w-full py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] transition-all duration-300 font-medium cursor-pointer"
                    >
                      ✨ Lihat Hasil
                    </a>
                  ) : (
                    <div className="flex items-center justify-center w-full py-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700/80 text-slate-400 dark:text-slate-500 text-sm">
                      Proses Editing...
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-card-bg rounded-[2rem] p-16 text-center border border-dashed border-card-border">
              <p className="text-slate-400 dark:text-slate-500 italic text-lg">
                "Belum ada momen indah yang tercatat..."
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-600 mt-2">
                Mulai abadikan momen Anda dengan mendaftarkannya sekarang.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
