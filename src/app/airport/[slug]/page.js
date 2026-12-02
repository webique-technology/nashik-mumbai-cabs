import React from "react";
import Link from "next/link";
import {
  getAirportTourBySlug,
  NashikAirportCabServices,
} from "@/lib/airportData";
import { DetailPage1 } from "@/components/sections/DetailPageComp";
import { generatePageMetadata } from "@/lib/seo";

// Optional: Pre-build all airport slug pages at build time for faster SEO & load speed
export async function generateStaticParams() {
  if (!Array.isArray(NashikAirportCabServices)) return [];
  return NashikAirportCabServices.map((item) => ({
    slug: item.slug,
  }));
}

// 1. Dynamic SEO Metadata Generator
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  // Fetch dynamic route data (works for both sync & async helpers)
  const airportTour = await getAirportTourBySlug(slug);

  if (!airportTour) {
    return {
      ...generatePageMetadata({
        staticData: {
          title: "Airport Route Not Found | Nashik Airport Cab Service",
          description:
            "The requested airport taxi route could not be found. Explore our 24/7 Nashik, Mumbai, Pune, Shirdi, and Chh. Sambhajinagar airport cab services.",
        },
        path: `/airport/${slug || ""}`,
      }),
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  // Safely extract dynamic fields regardless of your data object's key names
  const routeTitle =
    airportTour.seoTitle ||
    airportTour.title ||
    airportTour.heading ||
    "Airport Cab Service";

  const routeDescription =
    airportTour.seoDescription ||
    airportTour.description ||
    airportTour.shortDescription ||
    `Book reliable 24/7 ${routeTitle} with verified drivers, transparent fares, and sanitized sedans & SUVs. On-time airport pickup and drop guaranteed.`;

  const routeImage =
    airportTour.seoImage ||
    airportTour.bannerImage ||
    airportTour.image ||
    "/images/common-banner.avif";

  const routeKeywords = airportTour.keywords || [
    routeTitle,
    `${routeTitle} Taxi`,
    `${routeTitle} Cab Fare`,
    "Nashik Airport Cab Service",
    "24/7 Airport Pickup and Drop",
    "Outstation Airport Taxi Maharashtra",
  ];

  return generatePageMetadata({
    data: airportTour,
    staticData: {
      title: `${routeTitle} | 24/7 Airport Cab & Taxi Booking`,
      description: routeDescription,
      keywords: routeKeywords,
      image: routeImage,
    },
    path: `/airport/${slug}`,
  });
}

// 2. Server Component Default Export
export default async function AirportDetailPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const tour = await getAirportTourBySlug(slug);

  if (!tour) return <NotFoundError />;

  return <DetailPage1 dataObject={tour} />;
}

function NotFoundError() {
  return (
    <div className="container my-5 py-5 text-center bg-light rounded-3 border">
      <h1 className="display-6 fw-bold text-dark mb-3">
        Airport Route Not Found
      </h1>
      <p className="text-muted mb-4">
        We {"couldn't"} find the specific airport transfer route you are looking
        for.
      </p>
      <div className="d-flex justify-content-center gap-3 flex-wrap">
        <Link
          href="/airport"
          className="btn btn-warning px-4 py-2 fw-semibold text-dark shadow-sm"
        >
          View All Airport Routes
        </Link>
        <Link
          href="/"
          className="btn btn-outline-dark px-4 py-2 fw-semibold"
        >
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}