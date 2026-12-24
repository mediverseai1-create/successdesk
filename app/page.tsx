import Link from "next/link";
import Header from "@/components/Header";
import PlanGrid from "@/components/PlanGrid";
import ProductPreview from "@/components/home/ProductPreview";
import FeatureBlocks from "@/components/home/FeatureBlocks";
import Faq from "@/components/home/Faq";
import { Cta, Footer } from "@/components/home/CtaFooter";

const outcomes = [
  ["Revenue", "Defend renewals by ranking exposed ARR while there is time to act."],
  ["Cost", "Replace manual account reviews with a single AI analysis."],
  ["Speed", "Move from portfolio data to assigned tasks in one sitting."],
  ["Risk", "Surface weakening accounts with the reason attached."],
];
export default function Home() {
  return (
    <main>
      <div className="hero-glow">
        <Header />
        <section className="mx-auto max-w-4xl px-6 pb-40 pt-20 text-center">
          <span className="grad-ring inline-block rounded-full p-[1px]"><span className="block rounded-full bg-black px-5 py-2 text-xs font-extrabold uppercase tracking-wide">AI-native revenue retention platform</span></span>
          <h1 className="mt-10">AI that predicts churn and drives the response.</h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-300">SuccessDesk is built around Sage, the AI engine that analyzes your customer portfolio, predicts which revenue is at risk, decides the next action and automates the follow-through for B2B teams.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/signup" className="whitespace-nowrap rounded-full bg-white px-8 py-4 font-semibold text-black">Create account</Link>
            <Link href="/login" className="btn-arrow">Sign in <i aria-hidden>&rarr;</i></Link>
          </div>
        </section>
      </div>
      <ProductPreview />
      <section className="border-y border-[#1b3a40] bg-[#04141a] px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map(([t, d]) => <div key={t}><h2 className="text-[#35d6c4]">{t}</h2><p className="mt-3 text-slate-300">{d}</p></div>)}
        </div>
      </section>
      <FeatureBlocks />
      <section id="pricing" className="bg-white px-6 py-24 text-black">
        <h2 className="text-center">One intelligence engine. Four levels of scale.</h2>
        <PlanGrid />
      </section>
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
