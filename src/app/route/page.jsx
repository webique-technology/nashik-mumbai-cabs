import { redirect } from "next/navigation";
import { PopularCityRoute } from "@/lib/cityRouteData";

export default function RouteIndexPage() {
  const defaultSlug = PopularCityRoute[0]?.slug || "nashik-to-trimbakeshwar";
  redirect(`/route/${defaultSlug}`);
}
