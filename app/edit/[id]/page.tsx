import { getProjectById, updateProject, getProjects } from "../../actions";
import Link from "next/link";
import Image from "next/image";
import Sidebar from "../../components/Sidebar";
import MobileSidebar from "../../components/MobileSidebar";

export default async function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    return (
      <div className="p-16 text-center text-slate-500 bg-background min-h-screen flex flex-col justify-center items-center gap-4">
        <p className="text-xl font-light">Data klien tidak ditemukan!</p>
        <Link href="/dashboard" className="px-6 py-2.5 bg-slate-900 text-white rounded-2xl hover:bg-[#C8A96B]">
          Kembali ke Dashboard
        </Link>
      </div>
    );
  }

  // Fetch count of active projects for the admin sidebar
  const projects = await getProjects();
  const activeProjects = projects.filter(
    (p: any) => !["selesai", "done"].includes(p.status?.toLowerCase())
  ).length;

  return (
    <main className="min-h-screen bg-background flex transition-colors duration-500">
      {/* SIDEBAR */}
      <Sidebar activePage="dashboard" bottomCardLabel="Active Projects" bottomCardValue={activeProjects} />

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
        </div>

        {/* HEADER & BACK LINK */}
        <div className="mb-10">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-[#C8A96B] dark:bg-slate-800 dark:hover:bg-[#C8A96B] text-white text-xs font-medium rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 mb-6 group w-fit cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.2" stroke="currentColor" className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform duration-300">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            <span>Kembali ke Dashboard</span>
          </Link>

          <h2 className="text-3xl sm:text-4xl font-light text-slate-900 dark:text-white">
            Kelola Progres Klien
          </h2>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-2">
            Perbarui status pengerjaan project dan tautkan link Google Drive hasil akhir untuk diunduh klien.
          </p>
        </div>

        {/* FORM CARD */}
        <div className="max-w-3xl pb-12">
          <div className="bg-card-bg p-8 sm:p-10 rounded-[2.5rem] shadow-sm border border-card-border relative overflow-hidden group">
            {/* Background Accent Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 dark:bg-slate-900/10 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none transition-all duration-700 group-hover:bg-[#C8A96B]/10"></div>
            
            <form action={updateProject.bind(null, project.id)} className="relative z-10 space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Nama Klien (Read-Only) */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-500 dark:text-slate-400 mb-3">
                    Nama Klien / Pasangan
                  </label>
                  <div className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl text-slate-800 dark:text-slate-200 font-medium">
                    {project.client_name}
                  </div>
                </div>

                {/* Status Produksi */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Status Produksi <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="status"
                      defaultValue={project.status}
                      required
                      className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/30 focus:border-[#C8A96B] transition-all text-slate-800 dark:text-slate-200 appearance-none cursor-pointer"
                    >
                      <option value="Booking" className="dark:bg-slate-800 text-slate-900 dark:text-slate-200">Booking</option>
                      <option value="Editing" className="dark:bg-slate-800 text-slate-900 dark:text-slate-200">Editing Video/Foto</option>
                      <option value="Color Grading" className="dark:bg-slate-800 text-slate-900 dark:text-slate-200">Color Grading</option>
                      <option value="Done" className="dark:bg-slate-800 text-slate-900 dark:text-slate-200">Done (Siap Download)</option>
                    </select>
                    {/* Custom Dropdown Arrow */}
                    <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Link Google Drive */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Link Google Drive (Hasil Akhir)
                  </label>
                  <input
                    type="url"
                    name="drive_link"
                    defaultValue={project.drive_link || ""}
                    placeholder="https://drive.google.com/..."
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/30 focus:border-[#C8A96B] transition-all text-slate-800 dark:text-slate-200 placeholder-slate-400"
                  />
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 ml-2 leading-relaxed">
                    Masukkan URL tautan folder Drive berisi hasil foto/video untuk dapat diakses oleh klien.
                  </p>
                </div>
              </div>

              {/* Tombol Simpan */}
              <div className="pt-6 border-t border-card-border">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-10 py-4 bg-slate-900 dark:bg-slate-800 hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] text-white font-medium rounded-2xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Update Progres Project</span>
                  <svg 
                    className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>

            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
