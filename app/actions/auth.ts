"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

export async function login(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  // Cek role untuk menentukan tujuan redirect (opsional di action, utama di middleware)
  // Tapi kita bisa langsung redirect sesuai role di sini juga agar lebih cepat.
  const { data: profileData } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  if (profileData?.role === "admin") {
    redirect("/dashboard");
  } else {
    redirect("/client-dashboard");
  }
}

export async function register(prevState: any, formData: FormData) {
  const fullName = formData.get("fullName") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!fullName || !email || !password) {
    return { error: "Full name, email, and password are required" };
  }

  const supabase = await createClient();

  // Mendaftar akun baru
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  // Jika berhasil, Supabase akan mengirim email konfirmasi jika fitur itu nyala,
  // tapi kita asumsikan auto confirm nyala atau langsung diarahkan login.
  // Jika auto-confirm, bisa langsung redirect ke dashboard client.
  // Tapi umumnya kita redirect kembali ke halaman yang sesuai atau suruh cek email.
  // Untuk flow sederhana, asumsikan langsung redirect setelah berhasil signup.

  // Karena user baru default role-nya "user", kita redirect ke client-dashboard.
  // Atau kita redirect ke /login agar mereka login sendiri.

  redirect("/login?message=Registration successful. Please log in.");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
