import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { logout } from "@/app/actions/auth";
import SettingsForm from "@/app/settings/SettingsForm";
import ClientSidebar from "@/app/components/ClientSidebar";
import ClientMobileSidebar from "@/app/components/ClientMobileSidebar";

export default async function ClientSettingsPage() {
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

  const userProfile = {
    full_name: profile?.full_name || "",
    email: user.email || "",
    role: profile?.role || "user",
  };

  return (
    <main className="min-h-screen bg-background text-foreground flex transition-colors duration-500">
      {/* SIDEBAR */}
      <ClientSidebar activePage="settings" clientName={clientName} />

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
        <div className="mb-10">
          <p className="text-sm text-slate-400 dark:text-slate-500">Pengaturan Akun</p>
          <h2 className="text-3xl sm:text-4xl font-light text-slate-900 dark:text-white mt-1">
            Client Settings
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
