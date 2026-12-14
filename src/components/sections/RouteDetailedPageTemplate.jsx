import React from "react";
import { BookingForm } from "./CommonSec";
import { Col, Row, Table, Badge } from "react-bootstrap";
import { LinkPillBtn } from "../ui/Buttons";
import {
  PhoneCall,
  MapPin,
  Navigation,
  ArrowRight,
  Clock,
  AlertCircle,
  ShieldCheck,
  Compass,
} from "lucide-react";

export const RouteDetailedPageTemplate = ({ dataObject }) => {
  const data = dataObject || {};
  const pageTitle = data.name || data.title;
  const heroImage = data.routeImg || data.image;

  // Collect available route objects cleanly
  const roadRoutes = [
    data.detailedRoadRoute_1 || data.deatiledRoadRoute_1,
    data.detailedRoadRoute_2 || data.deatiledRoadRoute_2,
  ].filter(Boolean);

  const sightseeingStops =
    data.enRouteSightseeingStops || data.inRouteSightseeningStop || [];

  return (
    <main className="py-4 py-sm-5 bg-white text-dark">
      <div className="container">
        <Row className="g-4 justify-content-center">
          {/* Main Layout Content Column */}
          <Col lg={7}>
            <article className="data-details-page px-2">
              {/* 1. Dynamic Header Image Banner */}
              {heroImage && (
                <div className="w-100 overflow-hidden rounded-3 shadow-sm mb-4 detail-banner-wrap">
                  <img
                    src={heroImage}
                    alt={pageTitle}
                    className="img-fluid w-100 rounded-3 detail-banner-img"
                  />
                </div>
              )}

              {/* 2. Primary Hero Header */}
              <header className="mb-4">
                {pageTitle && (
                  <h1 className="detail-h1 fw-bold text-dark mb-3">
                    {pageTitle}
                  </h1>
                )}

                <div className="text-secondary lh-base fs-6">
                  {Array.isArray(data.description)
                    ? data.description.map((para, idx) => (
                        <p key={idx} className="mb-3">
                          {para}
                        </p>
                      ))
                    : data.intro && <p className="mb-3">{data.intro}</p>}

                  {data.fleetDescription && (
                    <p className="mb-0">{data.fleetDescription}</p>
                  )}
                </div>
              </header>

              {/* 3. Quick Route Overview Table */}
              {data.quickRouteOverview &&
                data.quickRouteOverview.length > 0 && (
                  <section className="mb-4 pt-3 border-top">
                    <h2 className="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                      <Compass size={22} className="text-warning" />
                      Quick Route Overview
                    </h2>
                    <div className="table-responsive rounded-3 border shadow-sm">
                      <Table hover className="mb-0 align-middle">
                        <thead className="table-light">
                          <tr>
                            <th className="py-3 px-3 text-dark fw-semibold route-table-col">
                              Route Detail
                            </th>
                            <th className="py-3 px-3 text-dark fw-semibold">
                              Information
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.quickRouteOverview.map((item, idx) => (
                            <tr key={idx}>
                              <td className="py-2 px-3 fw-semibold text-dark bg-light-subtle">
                                {item.RouteDetail}
                              </td>
                              <td className="py-2 px-3 text-secondary">
                                {item.routeInformation}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  </section>
                )}

              {/* 4. Detailed Road Route Options (Route 1 & Route 2) */}
              {roadRoutes.length > 0 && (
                <section className="mb-4 pt-3 border-top">
                  <h2 className="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                    <Navigation size={22} className="text-warning" />
                    By Road Route Options
                  </h2>

                  <div className="d-flex flex-column gap-3">
                    {roadRoutes.map((route, rIdx) => (
                      <div
                        key={rIdx}
                        className="p-3 p-sm-4 bg-light rounded-3 border shadow-sm"
                      >
                        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                          <h3 className="h5 fw-bold text-dark mb-0">
                            {route.routeTitle ||
                              (rIdx === 0
                                ? "Primary Direct Route (NH-848)"
                                : "Scenic Alternative Route")}
                          </h3>
                          <Badge
                            bg={rIdx === 0 ? "warning" : "secondary"}
                            text={rIdx === 0 ? "dark" : "light"}
                          >
                            {rIdx === 0 ? "Fastest Route" : "Alternative Route"}
                          </Badge>
                        </div>

                        {/* Visual Step-by-Step Route Path */}
                        {route.routeMap && route.routeMap.length > 0 && (
                          <div className="d-flex flex-wrap align-items-center gap-2 mb-3 p-3 bg-white rounded-2 border">
                            {route.routeMap.map((stop, sIdx) => (
                              <React.Fragment key={sIdx}>
                                <span className="badge bg-light text-dark border fw-medium px-2 py-2 text-wrap text-start">
                                  {stop}
                                </span>
                                {sIdx < route.routeMap.length - 1 && (
                                  <ArrowRight
                                    size={16}
                                    className="text-warning flex-shrink-0"
                                  />
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        )}

                        {/* Route Note Callout */}
                        {route.roadRouteNote && (
                          <div className="p-3 bg-white rounded-2 border-start border-warning border-4">
                            <p className="fw-bold text-dark small mb-1">
                              {route.roadRouteNote.rdnTitle}
                            </p>
                            <p className="text-secondary small mb-0 lh-base">
                              {route.roadRouteNote.rdnDescription}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 5. En-Route Sightseeing Stops */}
              {sightseeingStops.length > 0 && (
                <section className="mb-4 pt-3 border-top">
                  <h2 className="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                    <MapPin size={22} className="text-warning" />
                    Popular En-Route Sightseeing Stops
                  </h2>

                  <div className="row g-3">
                    {sightseeingStops.map((stop, idx) => {
                      const [spotTitle, ...spotDescParts] = stop.split(":");
                      const spotDesc = spotDescParts.join(":").trim();

                      return (
                        <div key={idx} className="col-12 col-md-6">
                          <div className="p-3 bg-light rounded-3 border h-100 shadow-sm">
                            <div className="d-flex align-items-start gap-2">
                              <span className="text-success fw-bold mt-1">
                                ✓
                              </span>
                              <div>
                                {spotDesc ? (
                                  <>
                                    <h3 className="h6 fw-bold text-dark mb-1">
                                      {spotTitle}
                                    </h3>
                                    <p className="text-secondary small mb-0 lh-base">
                                      {spotDesc}
                                    </p>
                                  </>
                                ) : (
                                  <p className="text-secondary small fw-medium mb-0">
                                    {stop}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 6. Visitor & Temple Guidelines */}
              {data?.guidelines &&
                (data.guidelines.templeTimings?.trim() ||
                  data.guidelines.peakDay?.trim() ||
                  data.guidelines.entryRules?.trim()) && (
                  <section className="mb-4 pt-3 border-top">
                    <h2 className="h4 fw-bold text-dark mb-3">
                      Travel & Darshan Guidelines
                    </h2>

                    <div className="d-flex flex-column gap-3">
                      {data.guidelines.templeTimings?.trim() && (
                        <div className="p-3 bg-light rounded-3 border-start border-success border-4 d-flex gap-3 align-items-start">
                          <Clock
                            size={20}
                            className="text-success flex-shrink-0 mt-1"
                          />
                          <div>
                            <h3 className="h6 fw-bold text-dark mb-1">
                              Temple Timings
                            </h3>
                            <p className="text-secondary small mb-0">
                              {data.guidelines.templeTimings}
                            </p>
                          </div>
                        </div>
                      )}

                      {data.guidelines.peakDay?.trim() && (
                        <div className="p-3 bg-light rounded-3 border-start border-warning border-4 d-flex gap-3 align-items-start">
                          <AlertCircle
                            size={20}
                            className="text-warning flex-shrink-0 mt-1"
                          />
                          <div>
                            <h3 className="h6 fw-bold text-dark mb-1">
                              Peak-Day Traffic & Parking Advisory
                            </h3>
                            <p className="text-secondary small mb-0 lh-base">
                              {data.guidelines.peakDay}
                            </p>
                          </div>
                        </div>
                      )}

                      {data.guidelines.entryRules?.trim() && (
                        <div className="p-3 bg-light rounded-3 border-start border-danger border-4 d-flex gap-3 align-items-start">
                          <ShieldCheck
                            size={20}
                            className="text-danger flex-shrink-0 mt-1"
                          />
                          <div>
                            <h3 className="h6 fw-bold text-dark mb-1">
                              Temple Entry Rules
                            </h3>
                            <p className="text-secondary small mb-0 lh-base">
                              {data.guidelines.entryRules}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </section>
                )}

              {/* 7. Legacy Dynamic Content Blocks (Preserved for other pages) */}
              {data.contentBlocks &&
                data.contentBlocks.map((block, index) => {
                  if (block.type === "text") {
                    return (
                      <section key={index} className="mb-4 pt-3 border-top">
                        {block.heading && (
                          <h2 className="h3 fw-bold text-dark mb-3">
                            {block.heading}
                          </h2>
                        )}
                        <p className="text-secondary lh-base fs-6">
                          {block.content}
                        </p>
                      </section>
                    );
                  }

                  if (block.type === "callout") {
                    return (
                      <section
                        key={index}
                        className="mb-4 p-4 bg-light rounded-3 border-start border-warning border-4 shadow-sm"
                      >
                        {block.heading && (
                          <h2 className="h4 fw-bold text-dark mb-2">
                            📍 {block.heading}
                          </h2>
                        )}
                        <p className="text-secondary lh-base mb-0">
                          {block.content}
                        </p>
                      </section>
                    );
                  }

                  if (block.type === "list") {
                    return (
                      <section key={index} className="mb-4 pt-3 border-top">
                        {block.heading && (
                          <h2 className="h3 fw-bold text-dark mb-3">
                            {block.heading}
                          </h2>
                        )}
                        {block.intro && (
                          <p className="text-secondary fw-medium mb-3">
                            {block.intro}
                          </p>
                        )}

                        <div className="row g-2 mb-3">
                          {block.items &&
                            block.items.map((item, listIdx) => (
                              <div key={listIdx} className="col-12 col-md-6">
                                <div className="d-flex align-items-start p-2 bg-light rounded border border-light-subtle h-100">
                                  <span className="text-success fw-bold me-2 px-1">
                                    ✓
                                  </span>
                                  <span className="text-secondary small fw-medium">
                                    {item}
                                  </span>
                                </div>
                              </div>
                            ))}
                        </div>

                        {block.closing && (
                          <p className="text-secondary lh-base mt-2">
                            {block.closing}
                          </p>
                        )}
                      </section>
                    );
                  }

                  return null;
                })}

              {/* 8. Bottom Custom Promotion Banner */}
              {data.longDistance && (
                <section className="p-4 bg-dark text-white rounded-3 mt-4">
                  <h3 className="h4 fw-bold mb-3 text-warning">
                    {data.longDistance.heading}
                  </h3>

                  {Array.isArray(data.longDistance.content) ? (
                    data.longDistance.content.map((value, i) => (
                      <p
                        key={i}
                        className="text-light fs-6 mb-3 opacity-75 lh-base"
                      >
                        {value}
                      </p>
                    ))
                  ) : (
                    <p className="text-light fs-6 mb-4 opacity-75 lh-base">
                      {data.longDistance.content}
                    </p>
                  )}

                  <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 pt-3 border-top border-secondary">
                    <span className="fw-bold text-uppercase text-warning small mb-2 mb-sm-0">
                      {data.longDistance.closing}
                    </span>
                  </div>
                </section>
              )}
            </article>
          </Col>

          {/* Sidebar Area with Booking Form */}
          <Col lg={5}>
            <div className="position-sticky" style={{ top: "80px" }}>
              <BookingForm
                btnClass="btn-square-primary"
                pageTitle={pageTitle}
              />

              <Row className="g-3 mt-2">
                <Col xs={6}>
                  <LinkPillBtn
                    href={"tel:+919225899899"}
                    icon={<PhoneCall size={18} />}
                    btnText={"Call Us"}
                    varaint="pill-btn primary rounded-2 text-center w-100 d-block"
                  />
                </Col>
                <Col xs={6}>
                  <LinkPillBtn
                    href={`https://wa.me/919225899899?text=${encodeURIComponent(
                      `Hello! I want to book a cab for ${pageTitle || "my trip"}.`,
                    )}`}
                    target="_blank"
                    btnText={"Contact Us"}
                    img={"/images/whatsapp.svg"}
                    varaint="pill-btn pill-btn-whatsapp gap-2 rounded-2 text-center w-100 d-block"
                  />
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </div>
    </main>
  );
};
