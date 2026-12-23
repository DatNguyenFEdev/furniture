import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { cover, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: site.url ? { canonical: "/" } : undefined,
  robots: { index: Boolean(site.url), follow: true },
  openGraph: {
    type: "website", siteName: site.name, locale: "vi_VN",
    title: `${site.name} | ${site.title}`, description: site.description,
    url: site.url || undefined, images: site.url ? [{ url: cover.src, alt: cover.alt }] : undefined,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName || site.name,
    url: site.url,
    description: site.description,
    ...(site.hotline && { telephone: site.hotline }),
    ...(site.email && { email: site.email }),
    ...(site.showroom && { address: site.showroom }),
    ...(site.social.length && { sameAs: site.social.map((item) => item.href) }),
  };

  return <html lang="vi">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&family=Cormorant+Garamond:wght@400;500&display=swap"
      />
      <script src="/scripts/site-header.js" defer />
    </head>
    <body>
      {site.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />}
      <a className="skip" href="#noi-dung">Đến nội dung chính</a>
      <Header />
      {children}
      <Footer />
    </body>
  </html>;
}
