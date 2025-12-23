import React from "react";
// 1. Tambahkan impor komponen Image dari next/image
import Image from "next/image";

interface LayoutProps {
  children: React.ReactNode;
}
export default function Layout({ children }: LayoutProps ) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-8 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        {children}
      </main>
    </div>
  ); 
}