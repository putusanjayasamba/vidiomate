import Link from "next/link";
import { getProjectClients } from "../actions";
import MobileSidebar from "../components/MobileSidebar";
import Sidebar from "../components/Sidebar";
import Image from "next/image";
import SearchInput from "../components/SearchInput";

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const resolvedParams = await searchParams;
  const clients = await getProjectClients(resolvedParams?.query);

  return (
    <main className="min-h-screen bg-background text-foreground flex transition-colors duration-500">
      {/* SIDEBAR */}
      <Sidebar activePage="clients" />

      {/* CONTENT */}
      <section className="flex-1 lg:ml-64 px-4 sm:px-6 lg:px-10 py-6 overflow-y-auto">
        
        {/* MOBILE TOPBAR */}
        <div className="lg:hidden flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <MobileSidebar />
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="logo" width={42} height={42} className="object-contain" />
              <h1 className="text-xl font-light text-slate-900 dark:text-white">
                Vidio<span className="italic text-[#C8A96B]">mate</span>
              </h1>
            </div>
          </div>
        </div>

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div>
            <p className="text-sm text-slate-400 dark:text-slate-500 font-medium tracking-wide uppercase mb-1">Client Management</p>
            <h1 className="text-3xl sm:text-4xl font-light text-slate-900 dark:text-white">Client Roster</h1>
          </div>
          
          <SearchInput />
        </div>

        {/* DATA CONTAINER */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {clients && clients.length > 0 ? (
            clients.map((client: any) => (
              <div
                key={client.id}
                className="group bg-card-bg rounded-[2rem] p-6 sm:p-8 border border-card-border shadow-sm hover:shadow-2xl hover:shadow-[#C8A96B]/10 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 capitalize leading-tight">
                      {client.name}
                    </h3>
                    <div className="bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-100 dark:border-slate-700/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B]"></span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {client.totalProjects} Project{client.totalProjects > 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div>
                      <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">Layanan Terakhir</p>
                      <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">{client.latestServiceType || "-"}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">Tanggal</p>
                        <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">
                          {client.latestEventDate ? new Date(client.latestEventDate).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          }) : "-"}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">Status</p>
                        <p className={`text-sm font-medium ${client.latestStatus === 'Selesai' ? 'text-green-600 dark:text-green-400' : 'text-[#C8A96B]'}`}>
                          {client.latestStatus || "-"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-card-border">
                  {client.phone ? (
                    <Link
                      href={`https://wa.me/${client.phone.replace(/[^0-9]/g, '').replace(/^0/, '62')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-slate-900 dark:bg-slate-800 text-white rounded-2xl py-3.5 flex items-center justify-center gap-2 hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] transition-all duration-300 font-medium group-hover:shadow-lg group-hover:shadow-[#C8A96B]/20 cursor-pointer"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                      </svg>
                      Hubungi Klien
                    </Link>
                  ) : (
                    <div className="w-full bg-slate-50 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500 rounded-2xl py-3.5 flex items-center justify-center font-medium border border-slate-100 dark:border-slate-700/80 cursor-not-allowed">
                      Tidak Ada Nomor
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 border border-card-border">
                <svg className="w-8 h-8 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-slate-800 dark:text-white mb-2">Belum Ada Klien</h3>
              <p className="text-slate-500 max-w-md">
                Klien akan otomatis muncul di sini setelah Anda menambahkan project baru.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
