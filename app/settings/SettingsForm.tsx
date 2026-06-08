"use client";

import { useActionState, useState } from "react";
import { updateProfile, updatePassword } from "./actions";

export default function SettingsForm({ 
  profile 
}: { 
  profile: { full_name: string; email: string; role: string; } 
}) {
  const [activeTab, setActiveTab] = useState<"profile" | "security">("profile");
  const [profileState, profileAction, isProfilePending] = useActionState(updateProfile, { error: "", success: "" });
  const [passwordState, passwordAction, isPasswordPending] = useActionState(updatePassword, { error: "", success: "" });

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
      
      {/* LEFT SIDEBAR - NAVIGATION */}
      <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
        
        {/* Navigation Tabs */}
        <div className="bg-card-bg p-4 rounded-[2rem] border border-card-border shadow-sm flex flex-row lg:flex-col gap-2 w-full">
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex-1 lg:flex-initial flex items-center justify-center lg:justify-start gap-3 px-5 py-4 rounded-2xl transition-all duration-300 font-medium text-sm ${
              activeTab === "profile"
                ? "bg-slate-900 dark:bg-slate-800 text-white shadow-md shadow-slate-900/10 dark:shadow-none"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.0" stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
            <span>Profil Akun</span>
          </button>

          <button
            onClick={() => setActiveTab("security")}
            className={`flex-1 lg:flex-initial flex items-center justify-center lg:justify-start gap-3 px-5 py-4 rounded-2xl transition-all duration-300 font-medium text-sm ${
              activeTab === "security"
                ? "bg-slate-900 dark:bg-slate-800 text-white shadow-md shadow-slate-900/10 dark:shadow-none"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.0" stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
            <span>Keamanan & Sandi</span>
          </button>
        </div>
      </div>

      {/* RIGHT CONTENT PANEL */}
      <div className="flex-1 w-full bg-card-bg p-8 sm:p-10 rounded-[2.5rem] shadow-sm border border-card-border relative overflow-hidden group">
        
        {/* Luxury Background Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-slate-50 dark:bg-slate-800/10 rounded-full blur-[90px] -mr-28 -mt-28 pointer-events-none transition-all duration-1000 group-hover:bg-[#C8A96B]/5 dark:group-hover:bg-[#C8A96B]/10"></div>
        
        <div className="relative z-10">
          
          {/* TAB 1: PROFILE FORM */}
          {activeTab === "profile" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8 pb-8 border-b border-card-border">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-900 to-slate-800 rounded-full flex items-center justify-center text-2xl text-[#C8A96B] font-light shadow-md border-2 border-card-border">
                    {profile.full_name?.charAt(0).toUpperCase() || profile.email?.charAt(0).toUpperCase() || "A"}
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-[#C8A96B] p-2 rounded-full text-white shadow-sm border-2 border-card-bg">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.0" stroke="currentColor" className="w-3.5 h-3.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15a2.25 2.25 0 0 0 2.25-2.25V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-2xl font-light text-slate-900 dark:text-white">Profil Akun</h3>
                    <span className="bg-[#C8A96B]/10 text-[#C8A96B] text-[10px] font-bold tracking-widest px-3 py-1 rounded-full uppercase border border-[#C8A96B]/20">
                      {profile.role}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Perbarui nama dan informasi kontak utama profil Anda.</p>
                </div>
              </div>

              <form action={profileAction} className="space-y-6 max-w-xl">
                <div className="grid grid-cols-1 gap-6">
                  
                  {/* FULL NAME INPUT */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Nama Lengkap</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                      </div>
                      <input 
                        type="text" 
                        name="fullName"
                        defaultValue={profile.full_name || ""} 
                        required
                        className="w-full pl-12 pr-5 py-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-2xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/20 focus:border-[#C8A96B] transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-400"
                        placeholder="Masukkan nama lengkap"
                      />
                    </div>
                  </div>
                  
                  {/* EMAIL INPUT (DISABLED) */}
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Alamat Email</label>
                      <span className="flex items-center gap-1.5 text-xs text-slate-400">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.0" stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                        </svg>
                        Terkunci
                      </span>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H4.5a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                        </svg>
                      </div>
                      <input 
                        type="email" 
                        defaultValue={profile.email || ""} 
                        disabled
                        className="w-full pl-12 pr-5 py-4 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl text-slate-400 dark:text-slate-500 cursor-not-allowed"
                      />
                    </div>
                    <div className="bg-[#f7f7f5] dark:bg-slate-800/30 p-4 rounded-2xl flex items-start gap-3 mt-1 border border-slate-100 dark:border-slate-700/50">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5 text-[#C8A96B] shrink-0 mt-0.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008h-.008v-.008Z" />
                      </svg>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        Email tidak dapat diubah karena terhubung langsung dengan kredensial autentikasi utama Anda di Vidiomate.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status Alerts */}
                {profileState?.error && (
                  <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-2xl text-sm border border-red-100 dark:border-red-900/30 flex items-center gap-3 animate-in fade-in duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-red-500 shrink-0">
                      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
                    </svg>
                    <span>{profileState.error}</span>
                  </div>
                )}
                
                {profileState?.success && (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 rounded-2xl text-sm border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-3 animate-in fade-in duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-emerald-500 shrink-0">
                      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                    </svg>
                    <span>{profileState.success}</span>
                  </div>
                )}

                {/* Submit button */}
                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={isProfilePending}
                    className="w-full sm:w-auto px-8 py-4 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl font-medium hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] active:scale-98 transition-all duration-300 shadow-md shadow-slate-900/10 hover:shadow-lg hover:shadow-[#C8A96B]/15 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[180px] gap-2 cursor-pointer"
                  >
                    {isProfilePending ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <span>Simpan Profil</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.0" stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: SECURITY FORM */}
          {activeTab === "security" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-card-border">
                <div className="w-16 h-16 bg-[#C8A96B]/10 rounded-2xl flex items-center justify-center text-[#C8A96B] border border-[#C8A96B]/20">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-light text-slate-900 dark:text-white">Perbarui Kata Sandi</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Ubah kata sandi secara berkala untuk menjaga akun Anda tetap aman.</p>
                </div>
              </div>

              <form action={passwordAction} className="space-y-6 max-w-xl">
                <div className="grid grid-cols-1 gap-6">
                  
                  {/* NEW PASSWORD */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Kata Sandi Baru</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
                        </svg>
                      </div>
                      <input 
                        type="password" 
                        name="password"
                        required
                        placeholder="Minimal 6 karakter"
                        className="w-full pl-12 pr-5 py-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-2xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/20 focus:border-[#C8A96B] transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-400"
                      />
                    </div>
                  </div>
                  
                  {/* CONFIRM NEW PASSWORD */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Konfirmasi Kata Sandi Baru</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                        </svg>
                      </div>
                      <input 
                        type="password" 
                        name="confirmPassword"
                        required
                        placeholder="Ulangi kata sandi baru"
                        className="w-full pl-12 pr-5 py-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-2xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/20 focus:border-[#C8A96B] transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Password Strength Guideline */}
                <div className="bg-[#C8A96B]/5 dark:bg-[#C8A96B]/10 border border-[#C8A96B]/10 dark:border-[#C8A96B]/20 p-5 rounded-2xl flex flex-col gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C8A96B]">Ketentuan Kata Sandi yang Kuat:</span>
                  <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>Harus memiliki panjang minimal 6 karakter.</li>
                    <li>Harus menggunakan kombinasi huruf besar, kecil, angka, dan simbol (misal: @, #, $).</li>
                    <li>Hindari kata sandi yang mudah ditebak (seperti tanggal lahir atau nama profil).</li>
                  </ul>
                </div>

                {/* Status Alerts */}
                {passwordState?.error && (
                  <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-2xl text-sm border border-red-100 dark:border-red-900/30 flex items-center gap-3 animate-in fade-in duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-red-500 shrink-0">
                      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
                    </svg>
                    <span>{passwordState.error}</span>
                  </div>
                )}
                
                {passwordState?.success && (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 rounded-2xl text-sm border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-3 animate-in fade-in duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-emerald-500 shrink-0">
                      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                    </svg>
                    <span>{passwordState.success}</span>
                  </div>
                )}

                {/* Submit button */}
                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={isPasswordPending}
                    className="w-full sm:w-auto px-8 py-4 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl font-medium hover:bg-[#C8A96B] dark:hover:bg-[#C8A96B] active:scale-98 transition-all duration-300 shadow-md shadow-slate-900/10 hover:shadow-lg hover:shadow-[#C8A96B]/15 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[180px] gap-2 cursor-pointer"
                  >
                    {isPasswordPending ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <span>Perbarui Sandi</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.0" stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}

