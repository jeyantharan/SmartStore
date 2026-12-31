import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function AdminHeading({ title }: { title: string }) {
  return (
    <div className="mb-8">
      <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-bone-muted hover:text-white">
        <ArrowLeft className="h-4 w-4" /> All products
      </Link>
      <h1 className="mt-3 font-display text-4xl uppercase md:text-5xl">{title}</h1>
    </div>
  );
}
