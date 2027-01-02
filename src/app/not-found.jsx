import Link from "next/link";
export const metadata = { title: "Page Not Found", robots: { index: false, follow: true } };
export default function NotFound() {
  return (<section className="grid min-h-screen place-items-center bg-ink px-5 text-center text-white"><div><p className="font-display text-9xl font-extrabold text-brand">404</p><h1 className="t-section font-display">Page not found</h1><p className="t-body mt-3 text-white/70">This page does not exist or was moved.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className="btn btn-brand">Go Home</Link><Link href="/services" className="btn btn-line">Our Services</Link></div></div></section>);
}
