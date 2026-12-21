import Link from "next/link";
import { navMenus } from "@/lib/content";
const link = "hover:text-white";
export default function Header() {
  return (
    <header className="sticky top-0 z-50 mx-auto flex max-w-[1280px] items-center justify-between rounded-b-xl border border-[#1b3a40] bg-[#0a1f24]/95 px-3 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center gap-10">
        <Link href="/" className="flex items-center gap-2 text-base font-semibold sm:text-xl">
          <span className="hidden h-6 w-6 rotate-45 sm:inline-block rounded-sm bg-gradient-to-br from-[#35d6c4] to-[#8b5cf6]" />SuccessDesk
        </Link>
        <nav className="hidden gap-7 text-[15px] text-slate-300 md:flex">
          {["Product", "Solutions"].map((m) => (
            <div key={m} className="group relative">
              <span className="cursor-pointer hover:text-white">{m} ▾</span>
              <div className="invisible absolute left-0 top-full w-56 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
                <ul className="rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-2 shadow-xl">
                  {navMenus[m].map((i) => <li key={i.href}><Link href={i.href} className="block rounded-lg px-3 py-2 hover:bg-white/10">{i.label}</Link></li>)}
                </ul>
              </div>
            </div>
          ))}
          <Link href="/customers" className={link}>Customers</Link>
          <div className="group relative">
            <span className="cursor-pointer hover:text-white">Resources ▾</span>
            <div className="invisible absolute left-0 top-full w-56 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
              <ul className="rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-2 shadow-xl">
                {navMenus.Resources.map((i) => <li key={i.href}><Link href={i.href} className="block rounded-lg px-3 py-2 hover:bg-white/10">{i.label}</Link></li>)}
              </ul>
            </div>
          </div>
          <Link href="/pricing" className={link}>Pricing</Link>
        </nav>
      </div>
      <div className="flex items-center gap-1.5 text-sm sm:gap-3 sm:text-[15px]">
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none whitespace-nowrap rounded-full border border-slate-500 px-3 py-1.5">Menu</summary>
          <div className="absolute right-0 mt-3 w-64 rounded-xl border border-[#1b3a40] bg-[#0a1f24] p-3 shadow-xl">
            {Object.entries(navMenus).map(([k, items]) => (
              <div key={k} className="mb-2"><p className="px-2 text-xs uppercase text-slate-500">{k}</p>
                {items.map((i) => <Link key={i.href} href={i.href} className="block px-2 py-1.5 hover:bg-white/10">{i.label}</Link>)}</div>
            ))}
            <Link href="/customers" className="block px-2 py-1.5">Customers</Link>
            <Link href="/pricing" className="block px-2 py-1.5">Pricing</Link>
          </div>
        </details>
        <Link href="/login" className="whitespace-nowrap rounded-full border border-white px-3 py-1.5 font-medium sm:px-5 sm:py-2 hover:bg-white/10">Sign in</Link>
        <Link href="/signup" className="whitespace-nowrap rounded-full bg-white px-3 py-1.5 font-medium sm:px-5 sm:py-2 text-black hover:bg-slate-200">Sign up</Link>
      </div>
    </header>
  );
}
