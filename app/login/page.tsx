"use client";

import Link from "next/link";
import Image from "next/image";
import { login } from "@/app/actions/auth";
import { useActionState } from "react";

const initialState = {
  error: "",
};

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(login, initialState);

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-6 overflow-y-auto">
      <div className="w-full max-w-md bg-white shadow-xl rounded-3xl md:rounded-[2rem] p-8 md:p-10 border border-slate-100">
        {/* LOGO */}
        <div className="flex justify-center mb-6">
          <Image
            src="/logo.png"
            alt="logo"
            width={140}
            height={140}
            className="object-contain"
            priority
          />
        </div>

        {/* TITLE */}
        <h1 className="text-4xl font-light text-slate-900 mb-2 text-center">
          Welcome Back
        </h1>

        <p className="text-slate-500 mb-8 text-center">
          Login to manage your wedding projects.
        </p>

        {/* FORM */}
        <form action={formAction} className="space-y-5">
          <div>
            <label htmlFor="email" className="text-sm text-slate-600 block font-medium">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="Masukkan email Anda"
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#C8A96B] transition text-slate-800"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm text-slate-600 block font-medium">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              required
              autoComplete="current-password"
              placeholder="Masukkan password Anda"
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#C8A96B] transition text-slate-800"
            />
          </div>

          {state?.error && (
            <p className="text-sm text-red-500 text-center">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-slate-900 text-white py-3.5 rounded-xl hover:bg-[#C8A96B] transition disabled:opacity-50 font-medium cursor-pointer"
          >
            {isPending ? "Masuk..." : "Login"}
          </button>
        </form>

        {/* REGISTER */}
        <p className="text-sm text-slate-500 mt-6 text-center">
          Don’t have an account?{" "}
          <Link href="/register" className="text-[#C8A96B] font-medium">
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}