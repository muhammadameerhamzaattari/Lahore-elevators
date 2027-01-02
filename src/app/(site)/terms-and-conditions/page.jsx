import { PageHero } from "@/components/Ui";
export const metadata = { title: "Terms and Conditions", description: "Terms for using the Lahore Elevators website.", alternates: { canonical: "/terms-and-conditions" } };
export default function Page() {
  return (<><PageHero title="Terms and Conditions" image="/images/elevator-company-lahore-cta.webp" crumbs={[{ name: "Terms and Conditions", href: "/terms-and-conditions" }]} /><section className="section wrap t-body max-w-3xl space-y-5 text-steel"><p>The information on this website is for general guidance. Prices, timelines, specifications and warranties are confirmed in a written quotation before work starts.</p><p>Photos and sample projects may be for demonstration. All content belongs to Lahore Elevators.</p><p>Replace this text with wording approved for your business.</p></section></>);
}
