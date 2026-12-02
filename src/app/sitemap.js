// app/sitemap.js
import { originalStaticTours } from "@/lib/cityData";
import { NashikAirportCabServices } from "@/lib/airportData";
import { NashikRailwayCabServices } from "@/lib/railwayData";
import { CabsData } from "@/lib/data";

export default function sitemap() {
  const baseUrl = "https://nashikmumbaicabs.com";
  const lastModified = new Date();

  // 1. Static Pages
  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/cabs`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/bus`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cities`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/airport`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/railway-station`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // 2. Dynamic City / Outstation Routes (/cities/[slug])
  const cityRoutes = Array.isArray(originalStaticTours)
    ? originalStaticTours
        .filter((item) => item?.slug)
        .map((item) => ({
          url: `${baseUrl}/cities/${item.slug}`,
          lastModified,
          changeFrequency: "weekly",
          priority: 0.85,
        }))
    : [];

  // 3. Dynamic Airport Routes (/airport/[slug])
  const airportRoutes = Array.isArray(NashikAirportCabServices)
    ? NashikAirportCabServices.filter((item) => item?.slug).map((item) => ({
        url: `${baseUrl}/airport/${item.slug}`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.85,
      }))
    : [];

  // 4. Dynamic Railway Station Routes (/railway-station/[slug])
  const railwayRoutes = Array.isArray(NashikRailwayCabServices)
    ? NashikRailwayCabServices.filter((item) => item?.slug).map((item) => ({
        url: `${baseUrl}/railway-station/${item.slug}`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.8,
      }))
    : [];

  // 5. Dynamic Cabs & Buses (/cabs/[slug] and /bus/[slug])
  const vehicleRoutes = Array.isArray(CabsData)
    ? CabsData.filter((item) => item?.slug).map((item) => {
        const isBus =
          item.category === "bus" ||
          item.type === "bus" ||
          item.slug.toLowerCase().includes("bus") ||
          item.slug.toLowerCase().includes("traveller");

        return {
          url: `${baseUrl}/${isBus ? "bus" : "cabs"}/${item.slug}`,
          lastModified,
          changeFrequency: "weekly",
          priority: 0.8,
        };
      })
    : [];

  return [
    ...staticRoutes,
    ...cityRoutes,
    ...airportRoutes,
    ...railwayRoutes,
    ...vehicleRoutes,
  ];
}
