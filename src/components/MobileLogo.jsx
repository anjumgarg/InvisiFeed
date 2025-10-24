"use client";

import { useRouter } from "next/navigation";

export default function MobileLogo() {
  const router = useRouter();

  return (
    <div className="lg:hidden flex justify-center items-center py-4">
      <h1
        className="text-3xl font-bold text-red-500 cursor-pointer hover:text-red-400 transition-all duration-300 hover:scale-105"
        onClick={() => router.push("/")}
      >
        Invoxly
      </h1>
    </div>
  );
}
