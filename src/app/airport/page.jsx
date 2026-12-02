import ServicesGridCardSection from "@/components/sections/ServicesGridSec";
import { CommonBanner } from "@/components/ui/cards";
import { NashikAirportCabServices } from "@/lib/airportData";

import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  staticData: {
    title: "Airport Cab & Taxi Service in Nashik | 24/7 Pickup & Drop",
    description:
      "Book reliable 24/7 airport pickup & drop cabs from Nashik to Mumbai (CSMIA), Pune, Shirdi, Ozar & Chh. Sambhajinagar airports. On-time, sanitized sedans & SUVs.",
    keywords: [
      "Nashik Airport Cab Service",
      "Nashik to Mumbai Airport Taxi",
      "Nashik to Pune Airport Cab",
      "Ozar Airport Taxi Nashik",
      "Nashik to Shirdi Airport Cab",
      "Chh. Sambhajinagar Airport Taxi from Nashik",
      "24/7 Airport Pickup and Drop Nashik",
      "CSMIA Airport Cab from Nashik",
    ],
    image: "https://nashikmumbaicabs.com/images/og-banner.jpg", // Update to "/images/airport-banner.jpg" if available in /public/images/
  },
  path: "/airport",
});

const AirportPage = () => {
  const breadcrumbPaths = [
    { label: "Home", url: "/" },
    { label: "Airport", url: "/airport" },
  ];
  return (
    <main>
      <CommonBanner
        title="Airport Services"
        breadcrumbs={breadcrumbPaths}
        bgImage={"/images/common-banner.avif"} // Can be static object image frame or direct hotlink string paths
        overlayOpacity={0.6}
        textAlign="center"
      />
      <ServicesGridCardSection data={NashikAirportCabServices} />
    </main>
  );
};

export default AirportPage;
