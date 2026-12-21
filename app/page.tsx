import Link from "next/link";
import Header from "@/components/Header";
import LogoStrip from "@/components/home/LogoStrip";
import ProductPreview from "@/components/home/ProductPreview";
import FeatureBlocks from "@/components/home/FeatureBlocks";
import Proof from "@/components/home/Proof";
import Faq from "@/components/home/Faq";
import { Cta, Footer } from "@/components/home/CtaFooter";
const plans = [
  { name: "Starter", price: "Free", blurb: "For solo teams getting organised.", href: "/signup" },
  { name: "Growth", price: "$47", blurb: "Scale with one-to-many programs.", href: process.env.NEXT_PUBLIC_STRIPE_LINK_47 },
  { name: "Scale", price: "$57", blurb: "Hybrid programs for any team model.", href: process.env.NEXT_PUBLIC_STRIPE_LINK_57 },
  { name: "Enterprise", price: "$97", blurb: "High-touch, unlimited full seats.", href: process.env.NEXT_PUBLIC_STRIPE_LINK_97 },
];
export default function Home() {
  return (
    <main>
      <div className="hero-glow">
        <Header />
        <section className="mx-auto max-w-4xl px-6 pb-40 pt-20 text-center">
          <span className="grad-ring inline-block rounded-full p-[1px]"><span className="block rounded-full bg-black px-5 py-2 text-xs font-extrabold uppercase tracking-wide">Meet Sage — your AI assistant in SuccessDesk</span></span>
          <h1 className="mt-10">Stop stitching it together.<br />Just ask Sage.</h1>
          <p className="mx-auto mt-8 max-w-xl text-lg text-slate-300">Sage gathers the customer context already living in SuccessDesk so you can ask questions, understand accounts and act across your book of business.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/signup" className="whitespace-nowrap rounded-full bg-white px-6 py-4 font-semibold text-black sm:px-8">Sign up free</Link>
            <Link href="/login" className="btn-arrow">Sign in <i>→</i></Link>
          </div>
        </section>
      </div>
      <ProductPreview />
      <LogoStrip />
      <FeatureBlocks />
      <Proof />
      <section id="pricing" className="bg-white px-6 py-24 text-black">
        <h2 className="text-center">Four plans, one platform.</h2>
        <div className="mx-auto mt-14 grid max-w-6xl gap-0 border border-slate-300 md:grid-cols-4">
          {plans.map((p) => (
            <div key={p.name} className="border-slate-300 p-8 md:border-r last:border-r-0">
              <h3 className="text-2xl font-bold">{p.name}</h3>
              <p className="mt-2 text-4xl">{p.price}<span className="text-base text-slate-500">{p.price !== "Free" && " /mo"}</span></p>
              <p className="mt-4 text-slate-600">{p.blurb}</p>
              <a href={p.href} className="mt-6 inline-block rounded-full bg-black px-6 py-3 text-white">{p.price === "Free" ? "Sign up" : "Upgrade"}</a>
            </div>
          ))}
        </div>
      </section>
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}


