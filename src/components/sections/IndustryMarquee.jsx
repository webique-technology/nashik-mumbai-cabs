"use client";
import React, { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PopularCityRoute } from "@/lib/cityRouteData";
import "../../styles/CommonSec.scss";
import "../../styles/main.scss";
import { Col, Row } from "react-bootstrap";

const CATEGORY_ORDER = [
  "Nashik Routes",
  "Mumbai Routes",
  "Pune Routes",
  "Shirdi Routes",
  "Chh. Sambhajinagar Routes",
];

export const DynamicFooterLinks = () => {
  const pathname = usePathname();

  // Hide background light modifier on specific sub-routes
  const hideBgLight = pathname === "/cabs" || pathname === "/bus";

  // Group all routes from PopularCityRoute by category in exact column order
  const groupedRouteSections = useMemo(() => {
    return CATEGORY_ORDER.map((categoryName, idx) => {
      const normalizedCategory = categoryName.trim().toLowerCase();

      const matchedRoutes = PopularCityRoute.filter(
        (route) => route.category?.trim().toLowerCase() === normalizedCategory,
      ).map((route) => {
        const href = `/route/${route.slug}`;
        return {
          id: route.id,
          name: route.name,
          href,
          isActive: pathname === href,
        };
      });

      return {
        id: `cat-${idx + 1}`,
        title: categoryName,
        links: matchedRoutes,
      };
    }).filter((section) => section.links.length > 0);
  }, [pathname]);

  return (
    <section className={`section-padding ${hideBgLight ? "" : "bg-light"}`}>
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-4 mb-md-5">
          <h2 className="section-title text-dark">
            POPULAR CITY{" "}
            <span className="title-highlight text-warning">SERVICES</span>
          </h2>
          <p className="text-muted">
            Discover Reliable Cab / Taxi Rental Services in Top Cities with
            Nashik Mumbai Pune Shirdi Chh. Sambhajinagar Cabs / Taxi. Click
            Below to Explore Availability!
          </p>
        </div>

        {/* 5-Column Links Grid */}
        <div className="route-links">
          {groupedRouteSections.map((section) => (
            <div key={section.id} className="route-links-col">
              {/* Column Heading */}
              <h3 className="fs-6 fw-bold text-uppercase mb-3 text-dark route-col-heading">
                {section.title}
              </h3>

              {/* Links List */}
              <ul className="list-unstyled d-flex flex-column gap-2 m-0 p-0">
                {section.links.map((link) => (
                  <li
                    key={link.id}
                    className="d-flex align-items-start gap-2 route-link-item"
                  >
                    <img
                      src="/images/hand-right.png"
                      className="icon route-pointer-icon mt-1 flex-shrink-0"
                      alt="pointer icon"
                    />
                    <Link
                      href={link.href}
                      className={`text-decoration-none link-text route-footer-link ${
                        link.isActive
                          ? "text-warning fw-semibold opacity-100"
                          : "text-dark opacity-75"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const RoutePillGrid = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">
          EXPLORE POPULAR <span className="text-warning">CITY ROUTES</span>
        </h2>
        <Row className="row g-2">
          {routePillGridData.map((route, catIdx) => (
            <Col xs={6} sm={4} md={3} lg={2} key={catIdx}>
              <Link
                href={route.href}
                className="btn btn-outline-secondary btn-sm w-100 py-2 text-truncate rounded-3 bg-white border-0 shadow-sm text-dark hover-shadow"
                style={{ fontSize: "10px", fontWeight: "500" }}
              >
                {route.name}
              </Link>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};
