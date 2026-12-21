import { notFound } from "next/navigation";
import ContentPage from "@/components/ContentPage";
import { solutionPages as pages } from "@/lib/content";
export const dynamicParams = false;
export function generateStaticParams() { return pages.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = pages.find((x) => x.slug === slug);
  return { title: p ? `SuccessDesk — ${p.name}` : "SuccessDesk" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = pages.find((x) => x.slug === slug); if (!p) notFound();
  return <ContentPage p={p} />;
}
