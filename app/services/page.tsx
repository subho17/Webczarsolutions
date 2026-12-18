import type { Metadata } from "next";
import { SITE_URL, COMPANY } from "@/lib/site";
import ServicesHubPage from "@/components/services/ServicesHubPage";
import { getServicesFaqSchema } from "@/content/servicesFaqs";

export const metadata: Metadata = {
  title: "IT Company & Digital Marketing Agency in Mohali | Webczar Solutions",
  description:
    "Webczar Solutions is a premier IT company and digital marketing agency based in Mohali, Punjab. We provide website design & development, custom software, eCommerce, SEO, Google Ads, IVR, bulk SMS, WhatsApp & RCS messaging.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "IT Company & Digital Marketing Agency in Mohali | Webczar Solutions",
    description:
      "Webczar Solutions is a premier IT company and digital marketing agency based in Mohali, Punjab. We provide website design & development, custom software, eCommerce, SEO, Google Ads, IVR, bulk SMS, WhatsApp & RCS messaging.",
    url: `${SITE_URL}/services`,
    siteName: COMPANY.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Company & Digital Marketing Agency in Mohali | Webczar Solutions",
    description:
      "Webczar Solutions is a premier IT company and digital marketing agency based in Mohali, Punjab. We provide website design & development, custom software, eCommerce, SEO, Google Ads, IVR, bulk SMS, WhatsApp & RCS messaging.",
  },
};

export default function ServicesPage() {
  const faqSchema = getServicesFaqSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <ServicesHubPage />
    </>
  );
}
