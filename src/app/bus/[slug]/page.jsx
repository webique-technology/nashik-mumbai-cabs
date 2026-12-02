import { notFound } from "next/navigation";
import { CabsData } from "@/lib/data";
import CabDetail from "@/components/sections/CabDetail";
import { generatePageMetadata } from "@/lib/seo";

// Helper to fetch bus/vehicle data by slug (supports sync or future async data)
async function getBusBySlug(slug) {
  if (!slug || !Array.isArray(CabsData)) return null;
  return CabsData.find((item) => item.slug === slug) || null;
}

// Pre-build valid bus detail routes at build time for faster SEO & load speed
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

  const bus = await getBusBySlug(slug);

  if (!bus) {
    return {
      ...generatePageMetadata({
        staticData: {
          title: "Bus Not Found | Nashik Bus & Tempo Traveller Rental",
          description:
            "The requested bus or group vehicle details could not be found. Explore our AC & Non-AC luxury buses and tempo travellers in Nashik.",
        },
        path: `/bus/${slug || ""}`,
      }),
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  // Safely extract vehicle fields regardless of object key naming in CabsData
  const vehicleName =
    bus.seoTitle || bus.title || bus.name || "Luxury Bus Rental";

  const seatingInfo = bus.seatingCapacity || bus.seats || bus.capacity || "";
  const capacityText = seatingInfo ? ` (${seatingInfo} Seater)` : "";

  const vehicleDescription =
    bus.seoDescription ||
    bus.description ||
    bus.shortDescription ||
    `Book ${vehicleName}${capacityText} on rent in Nashik for outstation group tours, weddings, corporate travel, and Mumbai, Pune & Shirdi trips. Clean AC fleet & experienced drivers.`;

  const vehicleImage =
    bus.seoImage ||
    bus.bannerImage ||
    bus.image ||
    bus.imageSrc ||
    "/images/common-banner.avif";

  const vehicleKeywords = bus.keywords || [
    `${vehicleName} on Rent in Nashik`,
    `${vehicleName} Hire Nashik`,
    seatingInfo ? `${seatingInfo} Seater Bus Rental Nashik` : "Group Bus Hire Nashik",
    "Outstation Bus Booking Nashik",
    "Luxury AC Bus Rental Nashik",
    "Nashik to Shirdi Mumbai Pune Bus Hire",
  ];

  return generatePageMetadata({
    data: bus,
    staticData: {
      title: `${vehicleName}${capacityText} on Rent in Nashik | Group Bus Hire`,
      description: vehicleDescription,
      keywords: vehicleKeywords,
      image: vehicleImage,
    },
    path: `/bus/${slug}`,
  });
}

// 2. Server Component Default Export
export default async function BusDetailPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const bus = await getBusBySlug(slug);

  if (!bus) {
    notFound();
  }

  return <CabDetail cab={bus} />;
}