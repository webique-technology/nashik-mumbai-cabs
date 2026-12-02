import React from "react";
import Link from "next/link";
import { getTourBySlug, getAllSlugs } from "@/lib/cityData";
import { DetailPage1 } from "@/components/sections/DetailPageComp";
import { generatePageMetadata } from "@/lib/seo";

// Pre-build all valid city tour/route pages at build time
export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  if (!Array.isArray(slugs)) return [];

  // Supports both [{ slug: "..." }] and ["..."] return formats
  return slugs
    .map((item) => (typeof item === "string" ? { slug: item } : item))
    .filter((item) => item?.slug);
}

// 1. Dynamic SEO Metadata Generator
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const tour = await getTourBySlug(slug);

  if (!tour) {
    return {
      ...generatePageMetadata({
        staticData: {
          title: "City Route Not Found | Nashik Outstation Cab Service",
          description:
            "The requested city tour package or outstation cab route could not be found. Explore our 24/7 Nashik to Mumbai, Pune, Shirdi & Sambhajinagar taxi services.",
        },
        path: `/cities/${slug || ""}`,
      }),
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  // Safely extract route details regardless of object key naming in cityData
  const routeTitle =
    tour.seoTitle ||
    tour.title ||
    tour.heading ||
    "Outstation Cab Service";

  const routeDescription =
    tour.seoDescription ||
    tour.description ||
    tour.shortDescription ||
    `Book ${routeTitle} with verified drivers, transparent one-way & round-trip fares, and sanitized AC sedans & SUVs. Reliable 24/7 outstation taxi service from Nashik.`;

  const routeImage =
    tour.seoImage ||
    tour.bannerImage ||
    tour.image ||
    "/images/common-banner.avif";

  const routeKeywords = tour.keywords || [
    routeTitle,
    `${routeTitle} Cab Booking`,
    `${routeTitle} Taxi Fare`,
    `${routeTitle} One Way Cab`,
    "Nashik Outstation Cab Service",
    "Intercity Taxi Booking Maharashtra",
  ];

  return generatePageMetadata({
    data: tour,
    staticData: {
      title: `${routeTitle} | Outstation Cab & Taxi Booking`,
      description: routeDescription,
      keywords: routeKeywords,
      image: routeImage,
    },
    path: `/cities/${slug}`,
  });
}

// 2. Server Component Default Export
export default async function CityDetailPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const tour = await getTourBySlug(slug);

  if (!tour) return <NotFoundError />;

  return <DetailPage1 dataObject={tour} />;
}

function NotFoundError() {
  return (
    <div className="container my-5 py-5 text-center bg-light rounded-3 border">
      <h1 className="display-6 fw-bold text-dark mb-3">Package Not Found</h1>
      <p className="text-muted mb-4">
        We {"couldn't"} find the specific city tour package you are looking for.
      </p>
      <div className="d-flex justify-content-center gap-3 flex-wrap">
        <Link
          href="/cities"
          className="btn btn-warning px-4 py-2 fw-semibold text-dark shadow-sm"
        >
          View All City Routes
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