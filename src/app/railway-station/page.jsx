import ServicesGridCardSection from "@/components/sections/ServicesGridSec";
import { CommonBanner } from "@/components/ui/cards";
import { NashikRailwayCabServices } from "@/lib/railwayData";

import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  staticData: {
    title: "Railway Station Cab & Taxi Service in Nashik | 24/7 Pickup & Drop",
    description:
      "Book reliable 24/7 railway station pickup & drop cabs from Nashik Road, Igatpuri, Manmad, Kalyan, Mumbai & Pune stations. Clean AC sedans & SUVs with on-time drivers.",
    keywords: [
      "Nashik Road Railway Station Cab",
      "Railway Station Taxi Service Nashik",
      "24/7 Railway Pickup and Drop Nashik",
      "Nashik to Igatpuri Railway Station Taxi",
      "Nashik to Manmad Station Cab Service",
      "Nashik to Kalyan Station Taxi",
      "Nashik to Mumbai Railway Station Cab",
      "Outstation Railway Transfer Nashik",
    ],
    image: "https://nashikmumbaicabs.com/images/og-banner.jpg", // Replace with "/images/railway-banner.jpg" if available in /public/images/
  },
  path: "/railway-station",
});

const RailwayStationPage = () => {
  const breadcrumbPaths = [
    { label: "Home", url: "/" },
    { label: "Railway Station", url: "/railway-station" },
  ];
  return (
    <main>
      <CommonBanner
        title="Railway Station Services"
        breadcrumbs={breadcrumbPaths}
        bgImage={"/images/common-banner.avif"} // Can be static object image frame or direct hotlink string paths
        overlayOpacity={0.6}
        textAlign="center"
      />
      <ServicesGridCardSection data={NashikRailwayCabServices} />
    </main>
  );
};

export default RailwayStationPage;
