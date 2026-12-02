import { PilgrimStandard } from "@/components/sections/CommonSec";
import { ServiceTabsSection } from "@/components/sections/ServicesTabSec";
import { CommonBanner } from "@/components/ui/cards";

import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  staticData: {
    title: "Bus & Tempo Traveller Rental in Nashik | Group & Outstation Tours",
    description:
      "Rent AC & Non-AC luxury buses, mini buses, and tempo travellers in Nashik for group tours, weddings, corporate events, and Mumbai, Pune & Shirdi pilgrimages.",
    keywords: [
      "Bus Rental in Nashik",
      "Luxury Bus Hire Nashik",
      "Mini Bus Rental Nashik",
      "Tempo Traveller on Rent in Nashik",
      "Outstation Bus Booking Nashik",
      "Wedding Bus Rental Nashik",
      "Corporate Group Bus Hire Nashik",
      "Nashik to Shirdi Bus Rental",
      "Bus service in Nashik",
      "traveller service in Nashik",
      "Nashik Bus booking",
      "local Bus service in Nashik",
      "24x7 Bus service Nashik",
      "Bus near me in Nashik",
      "Bus rental in Nashik",
      "Nashik taxi booking online",
    ],
    image: "https://nashikmumbaicabs.com/images/og-banner.jpg", // Replace with "/images/bus-banner.jpg" if available in /public/images/
  },
  path: "/bus",
});

const BusPage = () => {
  const breadcrumbPaths = [
    { label: "Home", url: "/" },
    { label: "Bus", url: "/bus" },
  ];
  return (
    <main>
      <CommonBanner
        title="Bus Services"
        breadcrumbs={breadcrumbPaths}
        bgImage={"/images/common-banner.avif"} // Can be static object image frame or direct hotlink string paths
        overlayOpacity={0.6}
        textAlign="center"
      />
      <ServiceTabsSection
        title="Group Travel"
        highlightWord="Buses"
        page="bus"
      />
      <PilgrimStandard />
    </main>
  );
};

export default BusPage;
