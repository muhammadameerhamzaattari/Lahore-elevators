import { PageHero } from "@/components/Ui";
export const metadata = { title: "Privacy Policy", description: "How Lahore Elevators uses the information you send us.", alternates: { canonical: "/privacy-policy" } };
export default function Page() {
  return (<><PageHero title="Privacy Policy" image="/images/elevator-company-lahore-cta.webp" crumbs={[{ name: "Privacy Policy", href: "/privacy-policy" }]} /><section className="section wrap t-body max-w-3xl space-y-5 text-steel"><p>When you send us a message through the contact form or WhatsApp, we use your name, phone number, city and project details only to reply to you and prepare a quote.</p><p>We do not sell your information. Messages sent through the contact form are saved so our team can follow up. Messages sent through WhatsApp follow WhatsApp privacy rules.</p><p>Please contact us if you want us to delete your details. Replace this text with wording approved for your business.</p></section></>);
}
