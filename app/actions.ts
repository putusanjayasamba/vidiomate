"use server";

import { createClient } from "../utils/supabase/server";

import { revalidatePath } from "next/cache";

import { redirect } from "next/navigation";

// Helper to normalize phone number to standard Indonesian format (starts with '0')
function normalizePhoneNumber(phone: string): string {
  if (!phone) return "";
  let cleaned = phone.replace(/[^0-9]/g, "");
  
  if (cleaned.startsWith("62")) {
    cleaned = "0" + cleaned.slice(2);
  } else if (!cleaned.startsWith("0") && cleaned.length > 0) {
    cleaned = "0" + cleaned;
  }
  
  return cleaned;
}

// ==============================
// GET ALL PROJECTS
// ==============================

export async function getProjects(query?: string) {

  const supabase = await createClient();

  let supabaseQuery = supabase
    .from("projects")
    .select("*")
    .order("event_date", { ascending: true });

  if (query) {
    supabaseQuery = supabaseQuery.ilike("client_name", `%${query}%`);
  }

  const { data, error } = await supabaseQuery;

  if (error) {
    console.log(error);
    return [];
  }

  return data || [];
}

// ==============================
// CREATE PROJECT
// ==============================

export async function createProject(formData: FormData) {

  const supabase = await createClient();
  const phone = formData.get("client_phone") as string;

  const rawFormData = {

    client_name: formData.get("client_name") as string,

    client_phone: normalizePhoneNumber(phone),

    event_date: formData.get("event_date") as string,

    service_type: formData.get("service_type") as string,

    status: "Booking",

  };

  const { error } = await supabase
    .from("projects")
    .insert([rawFormData]);

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");

  redirect("/dashboard");
}

// ==============================
// CREATE CLIENT PROJECT
// ==============================

export async function createClientProject(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Sesi tidak valid. Silakan login kembali.");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const clientName = profile?.full_name || user.email || "";
  const eventSuffix = formData.get("event_suffix") as string;
  
  // Pastikan nama event digabungkan dengan nama profil agar lolos query filtering dashboard client
  let fullClientName = eventSuffix;
  if (!eventSuffix.toLowerCase().includes(clientName.toLowerCase())) {
    fullClientName = `${clientName} - ${eventSuffix}`;
  }

  const phone = formData.get("client_phone") as string;

  const rawFormData = {
    client_name: fullClientName,
    client_phone: normalizePhoneNumber(phone),
    event_date: formData.get("event_date") as string,
    service_type: formData.get("service_type") as string,
    status: "Booking",
  };

  const { error } = await supabase
    .from("projects")
    .insert([rawFormData]);

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }

  revalidatePath("/client-dashboard");
  redirect("/client-dashboard");
}


// ==============================
// DELETE PROJECT
// ==============================

export async function deleteProject(id: number) {

  const supabase = await createClient();

  const { error } = await supabase
    .from("projects")
    .delete()
    .match({ id });

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}

// ==============================
// UPDATE PROJECT
// ==============================

export async function updateProject(
  id: number,
  formData: FormData
) {

  const supabase = await createClient();

  const updateData = {

    status: formData.get("status") as string,

    drive_link: formData.get("drive_link") as string,

  };

  const { error } = await supabase
    .from("projects")
    .update(updateData)
    .match({ id });

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");

  redirect("/dashboard");
}

// ==============================
// GET PROJECT BY ID
// ==============================

export async function getProjectById(id: string) {

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }

  return data;
}

// ==============================
// GET PROJECT CLIENTS
// ==============================

export async function getProjectClients(query?: string) {
  const supabase = await createClient();

  let supabaseQuery = supabase
    .from("projects")
    .select("*")
    .order("event_date", { ascending: false });

  if (query) {
    supabaseQuery = supabaseQuery.ilike("client_name", `%${query}%`);
  }

  const { data, error } = await supabaseQuery;

  if (error) {
    console.log(error);
    return [];
  }

  // Group by client_name
  const clientsMap = new Map<string, any>();

  for (const project of data || []) {
    const key = project.client_name?.toLowerCase().trim();
    if (!key) continue;

    if (!clientsMap.has(key)) {
      clientsMap.set(key, {
        id: key,
        name: project.client_name,
        phone: project.client_phone || null,
        latestEventDate: project.event_date,
        latestServiceType: project.service_type,
        latestStatus: project.status,
        totalProjects: 1,
      });
    } else {
      const existing = clientsMap.get(key);
      existing.totalProjects += 1;
      
      if (!existing.phone && project.client_phone) {
        existing.phone = project.client_phone;
      }
    }
  }

  return Array.from(clientsMap.values());
}

// ==============================
// GET TOMORROW PROJECTS (H-1 Alert)
// ==============================

export async function getTomorrowProjects() {
  const supabase = await createClient();

  // Dapatkan tanggal besok dalam format YYYY-MM-DD
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const date = String(tomorrow.getDate()).padStart(2, '0');
  const tomorrowString = `${year}-${month}-${date}`;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("event_date", tomorrowString);

  if (error) {
    console.log("Error fetching tomorrow projects:", error);
    return [];
  }

  return data || [];
}