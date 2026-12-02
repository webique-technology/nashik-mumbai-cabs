import { PilgrimStandard } from "@/components/sections/CommonSec";
import { ServiceTabsSection } from "@/components/sections/ServicesTabSec";
import { CommonBanner } from "@/components/ui/cards";

import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  staticData: {
    title: "Car & Cab Rental in Nashik | Outstation & Local Taxi",
    description:
      "Book affordable AC sedans, Ertiga & Innova Crysta cabs in Nashik for local sightseeing, airport transfers, and outstation trips to Mumbai, Pune & Shirdi.",
    keywords: [
      "Cab Service in Nashik",
      "Car Rental in Nashik",
      "Nashik Outstation Cabs",
      "Local Taxi Service Nashik",
      "Innova Crysta on Rent in Nashik",
      "Nashik to Mumbai Cab Booking",
      "Nashik to Pune Taxi Service",
      "Nashik to Shirdi Cab Hire",
      "cab service in Nashik",
      "taxi service in Nashik",
      "Nashik cab booking",
      "local cab service in Nashik",
      "24x7 cab service Nashik",
      "cab near me in Nashik",
      "car rental in Nashik",
      "Nashik taxi booking online",
    ],
    image: "https://nashikmumbaicabs.com/images/og-banner.jpg", // Replace with "/images/cabs-banner.jpg" if available in /public/images/
  },
  path: "/cabs",
});

const CabsPage = () => {
  const breadcrumbPaths = [
    { label: "Home", url: "/" },
    { label: "Cabs", url: "/cabs" },
  ];
  return (
    <main>
      <CommonBanner
        title="Cabs Services"
        breadcrumbs={breadcrumbPaths}
        bgImage={"/images/common-banner.avif"} // Can be static object image frame or direct hotlink string paths
        overlayOpacity={0.6}
        textAlign="center"
      />
      <ServiceTabsSection title="Choose Your" highlightWord="Cab" page="cabs" />
      <PilgrimStandard />
    </main>
  );
};

export default CabsPage;
