import Shell from "@/components/Shell";
import ContactForm from "@/components/ContactForm";
export const metadata = { title: "SuccessDesk — Contact" };
export default function Contact() {
  return (
    <Shell cta={false}>
      <section className="bg-[#0a1f24] px-6 py-24">
        <h1 className="text-center ">Talk to the team</h1>
        <p className="mt-4 text-center text-lg text-slate-300">Questions about plans, setup or security? Send us a note.</p>
        <ContactForm />
      </section>
    </Shell>
  );
}

