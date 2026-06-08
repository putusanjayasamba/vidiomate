import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { logout } from "../actions/auth";
import MobileSidebar from "../components/MobileSidebar";
import SettingsForm from "./SettingsForm";
import Sidebar from "../components/Sidebar";

export default async function SettingsPage() {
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

  if (profile?.role !== "admin") {
    // If a client accesses this, redirect to client settings (if we have one) or client dashboard
    redirect("/client-dashboard");
  }

  const userProfile = {
    full_name: profile?.full_name || "",
    email: user.email || "",
    role: profile?.role || "admin",
  };

  return (
    <main className="min-h-screen bg-background text-foreground flex transition-colors duration-500">
      {/* SIDEBAR */}
      <Sidebar activePage="settings" bottomCardLabel="Admin Account" bottomCardValue={userProfile.full_name || "Admin"} />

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
        <div className="mb-10">
          <p className="text-sm text-slate-400 dark:text-slate-500">Pengaturan Sistem</p>
          <h2 className="text-3xl sm:text-4xl font-light text-slate-900 dark:text-white mt-1">
            Admin Settings
          </h2>
        </div>

        {/* SETTINGS FORM */}
        <div className="pb-12">
          <SettingsForm profile={userProfile} />
        </div>
      </section>
    </main>
  );
}
