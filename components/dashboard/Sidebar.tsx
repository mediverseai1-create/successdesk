"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const items = [["/dashboard","Overview"],["/dashboard/accounts","Accounts"],["/dashboard/tasks","Tasks"],["/dashboard/sage","Sage AI"],["/dashboard/billing","Billing"],["/dashboard/settings","Settings"]];
export default function Sidebar({ email, plan, signOut }: { email: string; plan: string; signOut: () => Promise<void> }) {
  const path = usePathname();
  return (
    <aside className="border-b border-[#1b3a40] bg-[#0a1f24] md:min-h-screen md:w-60 md:border-b-0 md:border-r">
      <div className="flex items-center justify-between p-4 md:block">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold"><span className="inline-block h-5 w-5 rotate-45 rounded-sm bg-gradient-to-br from-[#35d6c4] to-[#8b5cf6]" />SuccessDesk</Link>
        <p className="hidden truncate text-xs text-slate-400 md:mt-6 md:block">{email}</p>
        <p className="hidden text-xs text-[#35d6c4] md:block">{plan} plan</p>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0">
        {items.map(([href, label]) => {
          const active = href === "/dashboard" ? path === href : path.startsWith(href);
          return <Link key={href} href={href} className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm ${active ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>{label}</Link>;
        })}
        <form action={signOut} className="md:mt-6"><button className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-white/5 hover:text-white">Sign out</button></form>
      </nav>
    </aside>
  );
}

