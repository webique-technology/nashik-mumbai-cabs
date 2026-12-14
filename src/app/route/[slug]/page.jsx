import { notFound } from "next/navigation";
import { PopularCityRoute } from "@/lib/cityRouteData";
import { RouteDetailedPageTemplate } from "@/components/sections/RouteDetailedPageTemplate";

const SITE_URL = "https://nashikmumbaicabs.com";
const SITE_NAME = "Nashik Mumbai Pune Shirdi Chh. Sambhajinagar Cabs";
const DEFAULT_ROUTE_IMG = "/images/nashik-city.jpg";

// Helper to extract distance & travel time from quickRouteOverview for richer SEO descriptions
function getRouteHighlights(routeData) {
  const overview = routeData?.quickRouteOverview || [];
  const distanceItem = overview.find((item) =>
    item.RouteDetail?.toLowerCase().includes("distance")
  );
  const timeItem = overview.find((item) =>
    item.RouteDetail?.toLowerCase().includes("time")
  );

  return {
    distance: distanceItem?.routeInformation || "",
    duration: timeItem?.routeInformation || "",
  };
}

export function generateStaticParams() {
  return (PopularCityRoute || [])
    .filter((route) => Boolean(route?.slug))
    .map((route) => ({
      slug: route.slug,
    }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const routeData = (PopularCityRoute || []).find((item) => item.slug === slug);

  if (!routeData) {
    return {
      title: `Route Not Found | ${SITE_NAME}`,
      robots: { index: false, follow: false },
    };
  }

  const { distance, duration } = getRouteHighlights(routeData);
  const canonicalUrl = `${SITE_URL}/route/${routeData.slug}`;
  const ogImageUrl = `${SITE_URL}${routeData.routeImg || DEFAULT_ROUTE_IMG}`;

  // Build a clean, click-worthy SEO title & description dynamically from routeData
  const pageTitle = `${routeData.name} Cab & Taxi Service | One-Way & Round Trip`;
  const baseDesc = Array.isArray(routeData.description)
    ? routeData.description[0]
    : routeData.description || "";

  const metaDescription = distance
    ? `Book ${routeData.name} cab (${distance}${
        duration ? `, ${duration}` : ""
      }). Clean AC sedans, SUVs & Tempo Travellers with experienced drivers and 24/7 doorstep pickup.`
    : baseDesc.slice(0, 160);

  // Split "City A to City B" for targeted local keywords
  const [origin = "", destination = ""] = routeData.name.split(/\s+to\s+/i);

  return {
    title: pageTitle,
    description: metaDescription,
    keywords: [
      `${routeData.name} cab`,
      `${routeData.name} taxi`,
      `${routeData.name} car rental`,
      `${routeData.name} cab fare`,
      origin && destination ? `${origin} to ${destination} one way cab` : "",
      origin && destination ? `${origin} to ${destination} outstation taxi` : "",
      routeData.category || "Outstation Cab Service Maharashtra",
    ].filter(Boolean),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: pageTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${routeData.name} Cab Service`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function RouteDetailPage({ params }) {
  const { slug } = await params;
  const routeData = (PopularCityRoute || []).find((item) => item.slug === slug);

  if (!routeData) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/route/${routeData.slug}`;
  const [origin = "Nashik", destination = "Maharashtra"] =
    routeData.name.split(/\s+to\s+/i);

  // Structured Data (JSON-LD) for Google Rich Results
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: routeData.category || "Routes",
            item: `${SITE_URL}/cabs`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: routeData.name,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "TaxiService",
        name: `${routeData.name} Cab Service`,
        description: Array.isArray(routeData.description)
          ? routeData.description[0]
          : routeData.description,
        url: canonicalUrl,
        image: `${SITE_URL}${routeData.routeImg || DEFAULT_ROUTE_IMG}`,
        provider: {
          "@type": "LocalBusiness",
          name: SITE_NAME,
          url: SITE_URL,
          areaServed: [origin.trim(), destination.trim(), "Maharashtra"],
        },
        areaServed: [
          { "@type": "City", name: origin.trim() },
          { "@type": "City", name: destination.trim() },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RouteDetailedPageTemplate dataObject={routeData} />
    </>
  );
}