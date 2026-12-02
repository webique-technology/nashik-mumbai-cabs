import React from "react";
import Link from "next/link";
import { getRailwayTourBySlug, getAllRailwaySlugs } from "@/lib/railwayData";
import { DetailPage1 } from "@/components/sections/DetailPageComp";
import { generatePageMetadata } from "@/lib/seo";

// Pre-build all valid railway station route pages at build time
export async function generateStaticParams() {
  const slugs = await getAllRailwaySlugs();
  if (!Array.isArray(slugs)) return [];

  // Handles both [{ slug: "..." }] and ["..."] return formats safely
  return slugs
    .map((item) => (typeof item === "string" ? { slug: item } : item))
    .filter((item) => item?.slug);
}

// 1. Dynamic SEO Metadata Generator
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const tour = await getRailwayTourBySlug(slug);

  if (!tour) {
    return {
      ...generatePageMetadata({
        staticData: {
          title: "Railway Station Route Not Found | Nashik Railway Cab Service",
          description:
            "The requested railway station cab route could not be found. Book 24/7 pickup and drop taxis for Nashik Road, Igatpuri, Manmad, Mumbai & Pune stations.",
        },
        path: `/railway-station/${slug || ""}`,
      }),
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  // Safely extract dynamic fields regardless of key naming in railwayData
  const routeTitle =
    tour.seoTitle ||
    tour.title ||
    tour.heading ||
    "Railway Station Cab Service";

  const routeDescription =
    tour.seoDescription ||
    tour.description ||
    tour.shortDescription ||
    `Book reliable 24/7 ${routeTitle} with verified drivers, transparent fares, and sanitized AC sedans & SUVs. On-time railway station pickup and drop guaranteed.`;

  const routeImage =
    tour.seoImage ||
    tour.bannerImage ||
    tour.image ||
    "/images/common-banner.avif";

  const routeKeywords = tour.keywords || [
    routeTitle,
    `${routeTitle} Taxi`,
    `${routeTitle} Cab Fare`,
    "Nashik Road Railway Station Cab",
    "24/7 Railway Pickup and Drop Nashik",
    "Outstation Railway Station Taxi Maharashtra",
  ];

  return generatePageMetadata({
    data: tour,
    staticData: {
      title: `${routeTitle} | 24/7 Railway Pickup & Drop Taxi`,
      description: routeDescription,
      keywords: routeKeywords,
      image: routeImage,
    },
    path: `/railway-station/${slug}`,
  });
}

// 2. Server Component Default Export
export default async function RailwayStationDetailPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const tour = await getRailwayTourBySlug(slug);

  if (!tour) return <NotFoundError />;

  return <DetailPage1 dataObject={tour} />;
}

function NotFoundError() {
  return (
    <div className="container my-5 py-5 text-center bg-light rounded-3 border">
      <h1 className="display-6 fw-bold text-dark mb-3">
        Railway Station Route Not Found
      </h1>
      <p className="text-muted mb-4">
        We {"couldn't"} find the specific railway station cab route you are
        looking for.
      </p>
      <div className="d-flex justify-content-center gap-3 flex-wrap">
        <Link
          href="/railway-station"
          className="btn btn-warning px-4 py-2 fw-semibold text-dark shadow-sm"
        >
          View All Railway Routes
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