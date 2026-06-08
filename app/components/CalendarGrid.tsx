"use client";

import { useState } from "react";
import Link from "next/link";

export default function CalendarGrid({ projects }: { projects: any[] }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  // getDay() returns 0 for Sunday, 1 for Monday.
  // We want Monday to be index 0, Sunday index 6.
  let firstDayOfMonth = new Date(year, month, 1).getDay();
  firstDayOfMonth = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1; 

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  
  const dayNames = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

  const getEventsForDate = (date: number) => {
    return projects.filter((p: any) => {
      if (!p.event_date) return false;
      const d = new Date(p.event_date);
      // Validasi tanggal 
      if (isNaN(d.getTime())) return false;
      
      return (
        d.getDate() === date &&
        d.getMonth() === month &&
        d.getFullYear() === year
      );
    });
  };

  const getEventsForSelectedDate = () => {
    if (!selectedDate) return [];
    return projects.filter((p: any) => {
      if (!p.event_date) return false;
      const d = new Date(p.event_date);
      if (isNaN(d.getTime())) return false;

      return (
        d.getDate() === selectedDate.getDate() &&
        d.getMonth() === selectedDate.getMonth() &&
        d.getFullYear() === selectedDate.getFullYear()
      );
    });
  };

  const selectedEvents = getEventsForSelectedDate();

  return (
    <div className="flex flex-col xl:flex-row gap-8">
      {/* CALENDAR SECTION */}
      <div className="flex-1 bg-card-bg p-6 md:p-10 rounded-[2.5rem] shadow-sm border border-card-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
          <div>
            <h3 className="text-3xl font-medium text-slate-800 dark:text-white">
              {monthNames[month]} <span className="font-light text-slate-400 dark:text-slate-500">{year}</span>
            </h3>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Pilih tanggal untuk melihat jadwal proyek.</p>
          </div>
          <div className="flex gap-2 self-end sm:self-auto">
            <button
              onClick={prevMonth}
              className="w-12 h-12 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-[#C8A96B] dark:hover:border-[#C8A96B] transition-all text-slate-500 dark:text-slate-400 cursor-pointer"
            >
              ←
            </button>
            <button
              onClick={nextMonth}
              className="w-12 h-12 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-[#C8A96B] dark:hover:border-[#C8A96B] transition-all text-slate-500 dark:text-slate-400 cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {dayNames.map((day, i) => (
            <div key={i} className="text-center text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pb-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2 md:gap-3">
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="h-16 md:h-28 rounded-[1rem] bg-slate-50/30 dark:bg-slate-800/10"></div>
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const date = i + 1;
            const events = getEventsForDate(date);
            const hasEvents = events.length > 0;
            
            const today = new Date();
            const isToday = today.getDate() === date && today.getMonth() === month && today.getFullYear() === year;
            const isSelected = selectedDate?.getDate() === date && selectedDate?.getMonth() === month && selectedDate?.getFullYear() === year;

            return (
              <div
                key={date}
                onClick={() => setSelectedDate(new Date(year, month, date))}
                className={`
                  relative h-16 md:h-28 rounded-[1rem] md:rounded-[1.25rem] border p-1 md:p-3 cursor-pointer transition-all duration-300 flex flex-col items-center sm:items-start
                  ${isSelected ? "border-[#C8A96B] bg-[#C8A96B]/5 ring-4 ring-[#C8A96B]/10 scale-[1.02] z-10 shadow-lg" : "border-card-border hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:scale-[1.02]"}
                `}
              >
                <span className={`
                  text-sm md:text-base font-medium w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full transition-colors
                  ${isToday ? "bg-slate-900 dark:bg-slate-800 text-white shadow-md" : "text-slate-700 dark:text-slate-300"}
                  ${isSelected && !isToday ? "text-[#C8A96B] bg-[#C8A96B]/10 dark:bg-[#C8A96B]/20" : ""}
                `}>
                  {date}
                </span>

                {hasEvents && (
                  <div className="mt-auto flex sm:flex-col gap-1 w-full justify-center sm:justify-start">
                    {/* Mobile dots */}
                    <div className="sm:hidden flex gap-1 mt-1">
                      {events.slice(0, 3).map((_, idx) => (
                        <div key={idx} className="w-1.5 h-1.5 rounded-full bg-[#C8A96B]"></div>
                      ))}
                    </div>
                    {/* Desktop badges */}
                    <div className="hidden sm:flex flex-col gap-1.5 w-full mt-2">
                      {events.slice(0, 2).map((evt: any, idx: number) => (
                        <div key={idx} className="text-[10px] truncate bg-[#C8A96B]/10 dark:bg-[#C8A96B]/20 text-[#C8A96B] px-2 py-1 rounded-lg font-medium border border-[#C8A96B]/20">
                          {evt.client_name}
                        </div>
                      ))}
                      {events.length > 2 && (
                        <div className="text-[10px] text-slate-400 dark:text-slate-500 px-1 font-medium">+ {events.length - 2} lagi</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* DETAILS PANEL SIDEBAR */}
      <div className="xl:w-96 flex flex-col shrink-0">
        <div className="bg-slate-900 dark:bg-slate-950/40 text-white p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden h-full min-h-[500px] border border-transparent dark:border-card-border">
          {/* Glassmorphism background effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C8A96B] rounded-full blur-[100px] opacity-20 -mr-20 -mt-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500 rounded-full blur-[100px] opacity-10 -ml-20 -mb-20 pointer-events-none"></div>
          
          <div className="relative z-10">
            <h4 className="text-slate-400 text-sm mb-1 uppercase tracking-widest">Jadwal Harian</h4>
            <h2 className="text-3xl font-light mb-8 pb-6 border-b border-white/10">
              {selectedDate ? selectedDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : "Pilih Tanggal"}
            </h2>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {selectedEvents.length > 0 ? (
                selectedEvents.map((project: any) => (
                  <div key={project.id} className="bg-white/5 dark:bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10 hover:bg-white/10 dark:hover:bg-white/20 transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-full font-bold
                        ${["selesai", "done"].includes(project.status.toLowerCase()) ? "bg-emerald-500/20 text-emerald-300" : "bg-[#C8A96B]/20 text-[#C8A96B]"}
                      `}>
                        {project.status}
                      </span>
                      <span className="text-xs text-slate-400 uppercase tracking-widest">{project.service_type}</span>
                    </div>
                    
                    <h3 className="font-medium text-xl mb-1 text-white">{project.client_name}</h3>
                    
                    <div className="flex items-center gap-2 mb-6 text-sm text-slate-400">
                      <span>📞</span>
                      <span>{project.client_phone || "Tidak ada no telepon"}</span>
                    </div>
                    
                    <Link 
                      href={`/edit/${project.id}`}
                      className="block text-center w-full py-3 bg-white/10 text-white rounded-2xl text-sm font-medium hover:bg-[#C8A96B] hover:text-white hover:shadow-[0_0_20px_rgba(200,169,107,0.3)] transition-all duration-300"
                    >
                      Kelola Project
                    </Link>
                  </div>
                ))
              ) : (
                <div className="text-center py-16 px-4 bg-white/5 rounded-3xl border border-white/5 border-dashed">
                  <div className="text-5xl mb-4 opacity-50 grayscale">☕</div>
                  <h3 className="text-lg font-medium text-white mb-2">Hari yang Santai</h3>
                  <p className="text-slate-400 text-sm">Tidak ada jadwal tercatat pada hari ini. Waktunya beristirahat atau tambahkan project baru!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
