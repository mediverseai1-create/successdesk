import Link from "next/link";
import { navMenus } from "@/lib/content";
const cols: Record<string, { label: string; href: string }[]> = {
  Product: navMenus.Product,
  Solutions: navMenus.Solutions,
  Resources: navMenus.Resources,
  Company: [{ label: "About", href: "/about" }, { label: "Customers", href: "/customers" }, { label: "Pricing", href: "/pricing" }, { label: "Contact", href: "/contact" }],
};
export function Cta() {
  return (
    <section className="bg-gradient-to-br from-[#2a1458] via-[#0a1f24] to-[#04141a] px-6 py-28 text-center">
      <h2 className="">Ready to see every account clearly?</h2>
      <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">Create a free workspace in a minute, or sign back in to pick up where you left off.</p>
      <div className="mt-10 flex justify-center gap-4">
        <Link href="/signup" className="whitespace-nowrap rounded-full bg-white px-6 py-4 font-semibold text-black sm:px-8">Sign up free</Link>
        <Link href="/login" className="rounded-full border border-white/30 px-8 py-4 font-semibold">Sign in</Link>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="border-t border-[#1b3a40] bg-[#04141a] px-6 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-5">
        <div><p className="text-xl font-semibold">SuccessDesk</p><p className="mt-3 text-sm text-slate-400">One workspace for every customer relationship.</p></div>
        {Object.entries(cols).map(([h, ls]) => (
          <div key={h}><p className="font-semibold">{h}</p><ul className="mt-3 space-y-2 text-sm text-slate-400">{ls.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}</ul></div>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-xs text-slate-500">© {new Date().getFullYear()} SuccessDesk. All rights reserved.</p>
    </footer>
  );
}


