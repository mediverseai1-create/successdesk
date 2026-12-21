import Header from "@/components/Header";
import { Cta, Footer } from "@/components/home/CtaFooter";
export default function Shell({ children, cta = true }: { children: React.ReactNode; cta?: boolean }) {
  return (<><div className="bg-gradient-to-b from-black to-[#05121a]"><Header /></div><main>{children}</main>{cta && <Cta />}<Footer /></>);
}
