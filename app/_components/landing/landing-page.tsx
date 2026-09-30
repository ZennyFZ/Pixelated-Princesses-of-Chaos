import { AboutSection } from "./about-section";
import { CURATOR_URL, STEAM_GROUP_URL } from "./data";
import { HeroSection } from "./hero-section";
import { ReviewsSection } from "./reviews-section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { StorySection } from "./story-section";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      ...(SITE_URL
        ? {
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
          }
        : {}),
    },
    {
      "@type": "Organization",
      name: SITE_NAME,
      sameAs: [CURATOR_URL, STEAM_GROUP_URL],
      ...(SITE_URL
        ? {
            "@id": `${SITE_URL}/#organization`,
            url: SITE_URL,
            logo: getSiteUrl("/icon.jpg"),
          }
        : {}),
    },
  ],
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="site-shell">
        <SiteHeader />

        <main id="top">
          <HeroSection />
          <ReviewsSection />
          <AboutSection />
          <StorySection />
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
