import { Quote } from "lucide-react";
import { PageHero, ReviewCard, Stars, Heading } from "@/components/Ui";
import { Reveal, Stagger, Item } from "@/components/Motion";
import ReviewForm from "@/components/ReviewForm";
import { getReviews } from "@/lib/data";
import { dirFor } from "@/lib/dir";
export const revalidate = 60;
export const metadata = { title: "Client Reviews", description: "Read genuine client reviews of Lahore Elevators lift and elevator work in Lahore and Pakistan.", alternates: { canonical: "/reviews" } };
export default async function Reviews() {
  const reviews = await getReviews();
  const avg = reviews.length ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10 : 0;
  return (
    <>
      <PageHero title="Client" accent="Reviews" text="Genuine feedback from our customers." image="/images/categories/modernization-upgrades.jpg" crumbs={[{ name: "Client Reviews", href: "/reviews" }]} />
      <section className="section wrap">
        {reviews.length > 0 ? (
          <>
            <Reveal from="zoom" className="mb-12 flex flex-col items-center gap-2 text-center"><p className="font-display text-6xl text-brand">{avg}</p><Stars n={Math.round(avg)} size={24} /><p className="text-sm text-steel">Average from {reviews.length} approved {reviews.length === 1 ? "review" : "reviews"}</p></Reveal>
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{reviews.map((r, i) => <Item key={r.id} from={dirFor(i)}><ReviewCard r={r} /></Item>)}</Stagger>
          </>
        ) : (
          <Reveal from="zoom"><div className="mx-auto max-w-2xl rounded-[28px] bg-white p-10 text-center"><Quote className="mx-auto text-brand" size={40} /><h2 className="mt-4 font-display text-3xl uppercase">No reviews yet</h2><p className="mt-2 text-steel">Be the first to share your experience using the form below.</p></div></Reveal>
        )}
      </section>
      <section className="section bg-white"><div className="wrap grid items-start gap-12 lg:grid-cols-2">
        <div><Heading label="SHARE YOUR EXPERIENCE" title="Write a" accent="Review" /><Reveal from="left"><p className="text-lg text-steel">Worked with Lahore Elevators? Tell us how it went. Every review is checked by our team before it is shown on the website.</p></Reveal></div>
        <Reveal from="right"><ReviewForm /></Reveal>
      </div></section>
    </>
  );
}
