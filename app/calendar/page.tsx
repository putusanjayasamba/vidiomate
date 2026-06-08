import Link from "next/link";
import Image from "next/image";
import { getProjects } from "../actions";
import MobileSidebar from "../components/MobileSidebar";
import Sidebar from "../components/Sidebar";
import { logout } from "../actions/auth";
import CalendarGrid from "../components/CalendarGrid";

export default async function CalendarPage() {
  const projects = await getProjects();

  return (
    <main className="min-h-screen bg-background text-foreground flex transition-colors duration-500">
      {/* SIDEBAR */}
      <Sidebar
        activePage="calendar"
        bottomCardLabel="Upcoming Events"
        bottomCardValue={projects.filter((p: any) => new Date(p.event_date) >= new Date()).length}
      />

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

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
          <div>
            <p className="text-sm text-slate-400 dark:text-slate-500">Jadwal Acara</p>
            <h2 className="text-3xl sm:text-4xl font-light text-slate-900 dark:text-white mt-1">
              Event Calendar
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/new"
              className="bg-slate-900 dark:bg-slate-800 text-white px-6 py-3 rounded-2xl hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] transition text-center shadow-md font-medium text-sm"
            >
              + Daftarkan Momen
            </Link>
          </div>
        </div>

        {/* CALENDAR GRID COMPONENT */}
        <div className="pb-12">
          <CalendarGrid projects={projects} />
        </div>
      </section>
    </main>
  );
}
