
import ContactHero from "@/components/contact/ContactHero";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <main className="flex-1">
      <ContactHero />
      <ContactInformation />
      <ContactForm />
    </main>
  );
}
