import Link from "next/link";
import Shell from "@/components/Shell";
export default function NotFound() {
  return (
    <Shell cta={false}>
      <section className="px-6 py-32 text-center">
        <h1>Page not found</h1>
        <p className="mt-4 text-slate-300">The address may have changed.</p>
        <Link href="/" className="mt-8 inline-block underline">Return to the home page</Link>
      </section>
    </Shell>
  );
}
