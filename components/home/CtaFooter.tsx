import Link from "next/link";
import Logo from "@/components/Logo";

export function Cta() {
  return (
    <section className="bg-gradient-to-br from-[#2a1458] via-[#0a1f24] to-[#04141a] px-6 py-28 text-center">
      <h2>Put AI in charge of retention intelligence</h2>
      <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">Give your revenue team a system that analyzes every account, predicts risk and sets the next move.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/signup" className="whitespace-nowrap rounded-full bg-white px-8 py-4 font-semibold text-black">Create account</Link>
        <Link href="/login" className="btn-arrow">Sign in <i aria-hidden>&rarr;</i></Link>
      </div>
    </section>
  );
}
const links = [["Risk prediction","/product/risk-prediction"],["Action engine","/product/action-engine"],["Ask Sage","/product/ask-sage"],["Guides","/guides"],["Pricing","/pricing"],["About","/about"]];
export function Footer() {
  return (
    <footer className="border-t border-[#1b3a40] bg-[#04141a] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center md:flex-row md:justify-between">
        <Logo />
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">{links.map(([l, h]) => <Link key={h} href={h} className="hover:text-white">{l}</Link>)}</nav>
        <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} SuccessDesk</p>
      </div>
    </footer>
  );
}
