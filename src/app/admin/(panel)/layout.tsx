import { ExternalLink, LogOut, Package, Plus } from "lucide-react";
import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { LogoMark } from "@/components/ui/LogoMark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function AdminPanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 md:px-6">
          <Link href="/admin" className="flex items-center gap-2.5">
            <LogoMark className="h-9 w-auto" />
            <span className="leading-none">
              <span className="block font-brand text-lg font-bold text-gold">Smart Store</span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-bone-muted">Admin</span>
            </span>
          </Link>
          <nav aria-label="Admin" className="ml-auto flex items-center gap-1 text-xs font-bold uppercase tracking-wider">
            <Link href="/admin" className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-bone-muted hover:text-white sm:flex">
              <Package className="h-4 w-4" /> Products
            </Link>
            <Link href="/admin/products/new" className="flex items-center gap-1.5 rounded-full bg-blood px-3 py-2 text-snow hover:bg-blood-dark">
              <Plus className="h-4 w-4" /> <span className="hidden sm:inline">Add product</span>
            </Link>
            <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-full px-3 py-2 text-bone-muted hover:text-white">
              <ExternalLink className="h-4 w-4" /> <span className="hidden md:inline">View store</span>
            </a>
            <ThemeToggle className="h-9 w-9 text-bone-muted [&_svg]:h-4 [&_svg]:w-4" />
            <form action={logout}>
              <button type="submit" className="flex items-center gap-1.5 rounded-full px-3 py-2 text-bone-muted hover:text-white">
                <LogOut className="h-4 w-4" /> <span className="hidden md:inline">Log out</span>
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-10">{children}</main>
    </>
  );
}
