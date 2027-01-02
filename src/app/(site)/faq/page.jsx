import Link from "next/link";
import { PageHero, Heading, JsonLd } from "@/components/Ui";
import { Reveal } from "@/components/Motion";
import Faq from "@/components/Faq";
import { faqs } from "@/data/faq";
export const metadata = { title: "Elevator FAQ - Common Questions About Lifts in Pakistan", description: "Answers about elevator installation, maintenance, modernization, home lifts, stair lifts and escalators from Lahore Elevators.", alternates: { canonical: "/faq" } };
export default function FaqPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <PageHero title="Frequently Asked" accent="Questions" text="Simple answers about lifts, installation and maintenance." image="/images/categories/passenger-commercial-elevators.jpg" crumbs={[{ name: "FAQ", href: "/faq" }]} />
      <section className="section wrap"><Heading label="HELP CENTER" title="Your Questions," accent="Answered" center /><Faq items={faqs} />
        <Reveal className="mt-12 text-center"><p className="t-body text-steel">Still have a question?</p><Link href="/contact" className="btn btn-brand mt-4">Contact Us</Link></Reveal></section>
    </>
  );
}
