import { notFound } from "next/navigation";
import { CabsData } from "@/lib/data";
import CabDetail from "@/components/sections/CabDetail";
import { generatePageMetadata } from "@/lib/seo";

// Helper to fetch cab data by slug (supports both sync array and future async API/DB)
async function getCabBySlug(slug) {
  if (!slug || !Array.isArray(CabsData)) return null;
  return CabsData.find((item) => item.slug === slug) || null;
}

// Pre-build valid cab detail routes at build time for faster SEO & load speed
export async function generateStaticParams() {
  if (!Array.isArray(CabsData)) return [];
  return CabsData.filter((item) => item.slug).map((item) => ({
    slug: item.slug,
  }));
}

// 1. Dynamic Metadata Generation for SEO Optimization
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const cab = await getCabBySlug(slug);

  if (!cab) {
    return {
      ...generatePageMetadata({
        staticData: {
          title: "Cab Not Found | Nashik Car & Taxi Rental Service",
          description:
            "The requested cab or vehicle details could not be found. Browse our sanitized sedans, Ertiga, and Innova Crysta cabs in Nashik.",
        },
        path: `/cabs/${slug || ""}`,
      }),
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  // Safely extract vehicle details regardless of property naming in CabsData
  const cabName = cab.seoTitle || cab.title || cab.name || "AC Cab Rental";

  const seatingInfo = cab.seatingCapacity || cab.seats || cab.capacity || "";
  const capacityText = seatingInfo ? ` (${seatingInfo} Seater)` : "";

  const cabDescription =
    cab.seoDescription ||
    cab.description ||
    cab.shortDescription ||
    `Rent ${cabName}${capacityText} in Nashik for local sightseeing, airport transfers, and outstation trips to Mumbai, Pune, Shirdi & Chh. Sambhajinagar. Clean AC cab with vetted driver.`;

  const cabImage =
    cab.seoImage ||
    cab.bannerImage ||
    cab.image ||
    cab.imageSrc ||
    "/images/common-banner.avif";

  const cabKeywords = cab.keywords || [
    `${cabName} on Rent in Nashik`,
    `${cabName} Cab Booking Nashik`,
    `${cabName} Per Km Rate Nashik`,
    seatingInfo
      ? `${seatingInfo} Seater Cab Hire Nashik`
      : "Outstation Cab Nashik",
    "Nashik to Mumbai Cab Booking",
    "Nashik to Shirdi Pune Taxi",
  ];

  return generatePageMetadata({
    data: cab,
    staticData: {
      title: `${cabName}${capacityText} on Rent in Nashik | Outstation & Local Cab`,
      description: cabDescription,
      keywords: cabKeywords,
      image: cabImage,
    },
    path: `/cabs/${slug}`,
  });
}

// 2. Server Component Default Export
export default async function CabDetailPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const cab = await getCabBySlug(slug);

  if (!cab) {
    notFound();
  }

  return <CabDetail cab={cab} />;
}
