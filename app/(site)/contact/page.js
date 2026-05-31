import GoldFrame from "@/components/brand/GoldFrame";
import ScrollReveal from "@/components/layout/ScrollReveal";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 md:px-6 md:py-24">
      <ScrollReveal>
        <h1 className="font-display text-4xl text-magenta md:text-5xl">
          Contact
        </h1>
        <p className="mt-4 text-ink/70">
          We would love to hear from you. Share your vision and we will be in
          touch.
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <GoldFrame className="mt-10">
          <ContactForm />
        </GoldFrame>
      </ScrollReveal>
    </div>
  );
}
