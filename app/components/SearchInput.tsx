"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useRef } from "react";

export default function SearchInput() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  function handleSearch(term: string) {
    // Hapus timer sebelumnya jika pengguna masih mengetik
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Buat timer baru, akan dieksekusi setelah 300ms pengguna berhenti mengetik
    timeoutRef.current = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (term) {
        params.set("query", term);
      } else {
        params.delete("query");
      }
      // Perbarui URL
      replace(`${pathname}?${params.toString()}`);
    }, 300);
  }

  return (
    <input
      type="text"
      placeholder="Cari nama project..."
      className="bg-card-bg border border-card-border rounded-2xl px-5 py-3 outline-none w-full sm:w-64 focus:border-[#C8A96B] transition text-foreground placeholder-slate-400"
      defaultValue={searchParams.get("query")?.toString()}
      onChange={(e) => handleSearch(e.target.value)}
    />
  );
}
