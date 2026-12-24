import Link from "next/link";
import Logo from "@/components/Logo";
import { navMenus } from "@/lib/content";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 mx-auto flex max-w-[1280px] items-center justify-between gap-2 rounded-b-xl border border-[#1b3a40] bg-[#0a1f24]/95 px-3 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center gap-10">
        <Logo />
        <nav className="hidden items-center gap-7 text-[15px] text-slate-300 lg:flex">
          {Object.entries(navMenus).map(([name, items]) => (
            <div key={name} className="group relative">
              <button type="button" className="hover:text-white">{name} <span aria-hidden className="inline-block h-1.5 w-1.5 -translate-y-0.5 rotate-45 border-b border-r border-current" /></button>
              <div className="invisible absolute left-0 top-full w-56 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <ul className="rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-2 shadow-xl">
                  {items.map((i) => <li key={i.href}><Link href={i.href} className="block rounded-lg px-3 py-2 hover:bg-white/10">{i.label}</Link></li>)}
                </ul>
              </div>
            </div>
          ))}
          <Link href="/guides" className="hover:text-white">Guides</Link>
          <Link href="/pricing" className="hover:text-white">Pricing</Link>
        </nav>
      </div>
      <div className="flex items-center gap-1.5 text-sm sm:gap-3 sm:text-[15px]">
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none whitespace-nowrap rounded-full border border-slate-500 px-3 py-1.5">Menu</summary>
          <div className="fixed inset-x-3 top-16 max-h-[75vh] overflow-y-auto rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-3 shadow-xl sm:left-auto sm:w-72">
            {Object.entries(navMenus).map(([name, items]) => (
              <div key={name} className="mb-2"><p className="px-2 text-xs uppercase text-slate-500">{name}</p>
                {items.map((i) => <Link key={i.href} href={i.href} className="block px-2 py-1.5 hover:bg-white/10">{i.label}</Link>)}</div>
            ))}
            <Link href="/guides" className="block px-2 py-1.5">Guides</Link>
            <Link href="/pricing" className="block px-2 py-1.5">Pricing</Link>
          </div>
        </details>
        <Link href="/login" className="whitespace-nowrap rounded-full border border-white px-3 py-1.5 font-medium hover:bg-white/10 sm:px-5 sm:py-2">Sign in</Link>
        <Link href="/signup" className="whitespace-nowrap rounded-full bg-white px-3 py-1.5 font-medium text-black hover:bg-slate-200 sm:px-5 sm:py-2">Sign up</Link>
      </div>
    </header>
  );
}
