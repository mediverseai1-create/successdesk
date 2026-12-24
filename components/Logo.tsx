import Link from "next/link";
/* The one logo used by the header, footer, auth pages and dashboard. app/icon.svg is the matching favicon. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 text-base font-semibold sm:text-lg ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" alt="" width={24} height={24} />
      SuccessDesk
    </Link>
  );
}
