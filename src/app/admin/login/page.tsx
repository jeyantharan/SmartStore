import type { Metadata } from "next";
import { Suspense } from "react";
import { LogoMark } from "@/components/ui/LogoMark";
import { LoginForm } from "@/components/admin/LoginForm";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export const metadata: Metadata = { title: "Log in" };

export default function AdminLoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-6">
      <ThemeToggle className="absolute right-4 top-4" />
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <LogoMark className="h-20 w-auto" />
          <h1 className="mt-5 font-brand text-3xl font-bold text-gold">Smart Store</h1>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.3em] text-bone-muted">Admin</p>
        </div>
        <Suspense fallback={<div className="h-48 animate-pulse rounded-2xl bg-ink-800" />}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
