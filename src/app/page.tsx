import { AppShell } from "@/components/layout/app-shell";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/navigation/site-header";
import { BrandStory } from "@/components/sections";
import { CustomerExperience } from "@/components/experience";
import { SiteFooter } from "@/components/navigation/site-footer";
import { brand } from "@/config/brand";
import { LoadingExperience } from "@/components/loading";

const siteUrl = brand.seo.siteUrl;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["CafeOrCoffeeShop", "LocalBusiness"],
      "@id": `${siteUrl}/#cafe`,
      name: brand.identity.name,
      description: brand.identity.businessType,
      url: siteUrl,
      telephone: brand.contact.phoneDisplay,
      priceRange: brand.seo.priceRange,
      image: `${siteUrl}${brand.seo.image.src}`,
      address: {
        "@type": "PostalAddress",
        ...brand.contact.addressSchema,
      },
      openingHoursSpecification: [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: brand.contact.openingHours.dayOfWeek,
        opens: brand.contact.openingHours.opens,
        closes: brand.contact.openingHours.closes,
      }],
      sameAs: [brand.contact.instagramHref, brand.contact.facebookHref],
      hasMap: brand.contact.mapsHref,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [{
        "@type": "ListItem",
        position: 1,
        name: brand.identity.name,
        item: `${siteUrl}/`,
      }],
    },
  ],
};

export default function Home() {
  return <LoadingExperience>
    <AppShell header={<SiteHeader />} footer={<SiteFooter />}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />
      <BrandStory />
      <CustomerExperience />
    </AppShell>
  </LoadingExperience>;
}
