import type { Metadata } from "next";
import { HomeView } from "@/features/home/components/HomeView";
import { JsonLd } from "@/components/common/JsonLd";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Premium Online Shopping for Electronics, Fashion & Home`,
  description: SITE_CONFIG.description,
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          potentialAction: {
            "@type": "SearchAction",
            target: `${SITE_CONFIG.url}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <HomeView />
    </>
  );
}
