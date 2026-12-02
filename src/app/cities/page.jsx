// src/app/cities/page.jsx
import ServicesGridCardSection from "@/components/sections/ServicesGridSec";
import { CommonBanner } from "@/components/ui/cards";
import { originalStaticTours } from "@/lib/cityData";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  staticData: {
    title: "Outstation & Intercity Cabs from Nashik | City Taxi Routes",
    description:
      "Book one-way & round-trip outstation cabs from Nashik to Mumbai, Pune, Shirdi, Chh. Sambhajinagar, Surat & Trimbakeshwar. Affordable AC sedans & SUVs 24/7.",
    keywords: [
      "Outstation Cabs from Nashik",
      "Intercity Taxi Service Nashik",
      "Nashik to Mumbai Cab Service",
      "Nashik to Pune Outstation Taxi",
      "Nashik to Shirdi Cab Booking",
      "Nashik to Chh. Sambhajinagar Taxi",
      "Nashik to Surat Outstation Cab",
      "One Way Cab Service Nashik",
      "Nashik to Mumbai cab",
      "Nashik to Pune cab",
      "Nashik to Shirdi cab",
      "one way cab Nashik to Mumbai",
      "outstation cab from Nashik",
      "round trip cab Nashik",
      "shared cab Nashik to Mumbai",
    ],
    image: "https://nashikmumbaicabs.com/images/og-banner.jpg", // Replace with "/images/cities-banner.jpg" if available in /public/images/
  },
  path: "/cities",
});

const CitiesPage = () => {
  const breadcrumbPaths = [
    { label: "Home", url: "/" },
    { label: "Cities", url: "/cities" },
  ];

  // Maps ONLY originalStaticTours to include redirect paths
  const staticCityServices = originalStaticTours.map((tour) => ({
    ...tour,
    redirectUrl: `/cities/${tour.slug}`,
  }));

  return (
    <main>
      <CommonBanner
        title="Cities Services"
        breadcrumbs={breadcrumbPaths}
        bgImage={"/images/common-banner.avif"}
        overlayOpacity={0.6}
        textAlign="center"
      />
      {/* Renders Grid with ONLY Original Static Tour Cards */}
      <ServicesGridCardSection data={staticCityServices} />
    </main>
  );
};

export default CitiesPage;
