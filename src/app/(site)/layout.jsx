import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/Ui";
import { SettingsProvider } from "@/components/SettingsProvider";
import { pickCities } from "@/components/CitiesSection";
import { getSettings, getElevators } from "@/lib/data";
import { siteUrl } from "@/lib/settings";
export const revalidate = 60;
export default async function SiteLayout({ children }) {
  const [s, elevators] = await Promise.all([getSettings(), getElevators()]);
  const cities = pickCities(s);
  const area = [{ "@type": "Country", name: "Pakistan" }, ...cities.map((c) => ({ "@type": "City", name: c.name }))];
  const org = { "@type": "Organization", name: s.companyName, url: siteUrl, description: s.description, areaServed: area, ...(s.email && { email: s.email }), ...(s.phone && { telephone: s.phone }) };
  const biz = s.address || s.phone ? { "@type": "LocalBusiness", name: s.companyName, url: siteUrl, image: `${siteUrl}/images/images\elevator-company-lahore-hero.webp`, areaServed: area, ...(s.phone && { telephone: s.phone }), ...(s.email && { email: s.email }), ...(s.address && { address: { "@type": "PostalAddress", streetAddress: s.address, addressLocality: "Lahore", addressCountry: "PK" } }) } : null;
  return (
    <SettingsProvider value={{ settings: s, elevators: elevators.map((e) => ({ slug: e.slug, title: e.title })) }}>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [org, { "@type": "WebSite", name: s.companyName, url: siteUrl }, ...(biz ? [biz] : [])] }} />
      <Navbar />
      <main>{children}</main>
      <Footer settings={s} elevators={elevators} cities={cities} />
    </SettingsProvider>
  );
}
