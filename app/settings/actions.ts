"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export interface FormState {
  error: string;
  success: string;
}

export async function updateProfile(prevState: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  const fullName = formData.get("fullName") as string;

  if (!fullName) {
    return { error: "Nama lengkap tidak boleh kosong.", success: "" };
  }

  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: "Gagal memverifikasi sesi pengguna.", success: "" };
  }

  // Update table profiles
  const { error: profileError } = await supabase
    .from("profiles")
    .update({ full_name: fullName })
    .eq("id", user.id);

  if (profileError) {
    return { error: profileError.message, success: "" };
  }

  // Update auth metadata as well just in case
  await supabase.auth.updateUser({
    data: { full_name: fullName }
  });

  revalidatePath("/settings");
  
  return { success: "Profil berhasil diperbarui!", error: "" };
}

export async function updatePassword(prevState: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!password || !confirmPassword) {
    return { error: "Semua kolom password harus diisi.", success: "" };
  }

  if (password !== confirmPassword) {
    return { error: "Konfirmasi password tidak cocok.", success: "" };
  }

  if (password.length < 6) {
    return { error: "Password harus minimal 6 karakter.", success: "" };
  }

  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  if (!hasUppercase || !hasLowercase || !hasNumber || !hasSymbol) {
    return { 
      error: "Password harus menggunakan kombinasi huruf besar, kecil, angka, dan simbol.", 
      success: "" 
    };
  }

  const { error } = await supabase.auth.updateUser({ password: password });

  if (error) {
    return { error: error.message, success: "" };
  }

  return { success: "Password berhasil diperbarui!", error: "" };
}
