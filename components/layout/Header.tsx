import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="#top" className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center rounded-xl bg-teal-400/10 p-1.5 ring-1 ring-teal-400/40">
            <Image
              src="/logo.svg"
              alt="MAI"
              width={96}
              height={26}
              priority
            />
          </span>
          <span className="sr-only">MAI home</span>
        </Link>
        <nav aria-label="Primary" className="text-xs font-medium text-slate-300">
          <a href="#contact" className="hover:text-teal-300 focus-visible:text-teal-300">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

