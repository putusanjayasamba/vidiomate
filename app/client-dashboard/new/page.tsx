import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { createClientProject } from "@/app/actions";
import ClientSidebar from "@/app/components/ClientSidebar";
import ClientMobileSidebar from "@/app/components/ClientMobileSidebar";

export default async function ClientNewProjectPage() {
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

  const clientName = profile?.full_name || user.email || "";

  // Fetch client projects to get dynamic count for the sidebar
  const { data: projectsData } = await supabase
    .from("projects")
    .select("*")
    .ilike("client_name", `%${clientName}%`);

  const projectsCount = projectsData?.length || 0;

  return (
    <main className="min-h-screen bg-background text-foreground flex transition-colors duration-500">
      {/* SIDEBAR */}
      <ClientSidebar activePage="moments" clientName={clientName} projectsCount={projectsCount} />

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

        {/* HEADER & BACK BUTTON */}
        <div className="mb-10">
          <Link
            href="/client-dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-[#C8A96B] dark:bg-slate-800 dark:hover:bg-[#C8A96B] text-white text-xs font-medium rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 mb-6 group w-fit cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.2" stroke="currentColor" className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform duration-300">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            <span>Kembali ke Dashboard</span>
          </Link>

          <h2 className="text-3xl sm:text-4xl font-light text-slate-900 dark:text-white">
            Daftarkan Momen Baru Anda
          </h2>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-2">
            Mulai langkah awal untuk mendokumentasikan momen indah Anda bersama Vidiomate.
          </p>
        </div>

        {/* FORM CARD */}
        <div className="max-w-3xl pb-12">
          <div className="bg-card-bg p-8 sm:p-10 rounded-[2.5rem] shadow-sm border border-card-border relative overflow-hidden group">
            {/* Background Accent Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 dark:bg-slate-900/10 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none transition-all duration-700 group-hover:bg-[#C8A96B]/10"></div>
            
            <form action={createClientProject} className="relative z-10 space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Nama Akun Klien (Read-Only) */}
                <div className="col-span-1 md:col-span-2">
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Nama Utama Anda (Akun)
                    </label>
                    <span className="flex items-center gap-1.5 text-xs text-[#C8A96B] font-medium bg-[#C8A96B]/10 px-2.5 py-0.5 rounded-full border border-[#C8A96B]/20">
                      Terkoneksi Otomatis
                    </span>
                  </div>
                  <input
                    type="text"
                    disabled
                    value={clientName}
                    className="w-full px-5 py-4 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl text-slate-400 dark:text-slate-500 cursor-not-allowed font-medium"
                  />
                </div>

                {/* Tambahan Detail / Nama Pasangan */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Detail Acara / Nama Pasangan <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="event_suffix"
                    required
                    placeholder="Contoh: & Sari Wedding ATAU - Prewedding Day"
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/30 focus:border-[#C8A96B] transition-all text-slate-800 dark:text-slate-200 placeholder-slate-400"
                  />

                </div>

                {/* Nomor WhatsApp */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Nomor WhatsApp Klien <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 font-medium">+62</span>
                    <input
                      type="text"
                      name="client_phone"
                      required
                      placeholder="81234567890"
                      className="w-full pl-14 pr-5 py-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/30 focus:border-[#C8A96B] transition-all text-slate-800 dark:text-slate-200 placeholder-slate-400"
                    />
                  </div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 ml-2">Gunakan format angka tanpa angka 0 di depan.</p>
                </div>

                {/* Tanggal Acara */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Tanggal Acara <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="event_date"
                    required
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/30 focus:border-[#C8A96B] transition-all text-slate-800 dark:text-slate-200"
                  />
                </div>

                {/* Jenis Jasa */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Jenis Layanan <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="service_type"
                      required
                      className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/30 focus:border-[#C8A96B] transition-all text-slate-800 dark:text-slate-200 appearance-none cursor-pointer"
                    >
                      <option value="" disabled selected className="dark:bg-slate-800 text-slate-500">Pilih Layanan</option>
                      <option value="Wedding Photography" className="dark:bg-slate-800 text-slate-900 dark:text-slate-200">Wedding Photography</option>
                      <option value="Wedding Videography" className="dark:bg-slate-800 text-slate-900 dark:text-slate-200">Wedding Videography</option>
                      <option value="Wedding (Foto & Video)" className="dark:bg-slate-800 text-slate-900 dark:text-slate-200">Wedding (Foto & Video)</option>
                      <option value="Event Documentation" className="dark:bg-slate-800 text-slate-900 dark:text-slate-200">Event Documentation</option>
                    </select>
                    {/* Custom Dropdown Arrow */}
                    <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tombol Simpan */}
              <div className="pt-6 border-t border-card-border">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-10 py-4 bg-slate-900 dark:bg-slate-800 hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] text-white font-medium rounded-2xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Simpan Project Baru</span>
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
