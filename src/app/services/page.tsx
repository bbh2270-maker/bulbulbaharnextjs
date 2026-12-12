import type { Metadata } from "next";
import ServicesCatalogClient from "@/components/services/ServicesCatalogClient";

export const metadata: Metadata = {
  title: "SEO & Digital Marketing Services in Bangladesh",
  description:
    "Explore complete SEO, Local SEO, YouTube SEO, Web Design, Content Writing, Graphic Design & App Development services in Bangladesh by Bulbul Bahar.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "SEO & Digital Marketing Services in Bangladesh | Bulbul Bahar",
    description:
      "Explore complete SEO, Local SEO, YouTube SEO, Web Design, Content Writing, Graphic Design & App Development services in Bangladesh by Bulbul Bahar.",
    url: "https://bulbulbahar.cloud/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return <ServicesCatalogClient />;
}
