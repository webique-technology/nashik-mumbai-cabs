import React from "react";
import { CommonBanner } from "@/components/ui/cards";
import innerPageBg from "../../../public/images/common-banner.avif";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  staticData: {
    title:
      "Terms & Conditions | Nashik Mumbai Pune Shirdi Chh. Sambhaji Nagar Cab Services",
    description:
      "Read the Terms & Conditions of Nashik Mumbai Pune Shirdi Chh. Sambhaji Nagar Cab Services covering cab bookings, cancellations, payment terms, user responsibilities, and liability.",
    keywords: [
      "Terms and Conditions Nashik Mumbai Cabs",
      "Nashik Mumbai Pune Shirdi Chh. Sambhaji Nagar Cab Services Terms",
      "Cab Booking Cancellation Policy Nashik",
      "Taxi Rental Terms and Conditions",
    ],
    image: "/images/about-banner.jpg",
  },
  path: "/terms-conditions",
});

export default function TermsAndConditionsPage() {
  const breadcrumbPaths = [
    { label: "Home", url: "/" },
    { label: "Terms & Conditions", url: "/terms-conditions" },
  ];

  return (
    <main>
      <CommonBanner
        title="Terms & Conditions"
        breadcrumbs={breadcrumbPaths}
        bgImage={innerPageBg}
        overlayOpacity={0.6}
        textAlign="center"
      />

      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-md-12">
              <div className="bg-white p-4 p-md-5 rounded-3 shadow-sm border">
                {/* 1. Acceptance of Terms */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    1. Acceptance of Terms
                  </h2>
                  <p className="text-muted mb-0">
                    By using our website and booking services, you agree to
                    these Terms &amp; Conditions.
                  </p>
                </div>

                {/* 2. Services Offered */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    2. Services Offered
                  </h2>
                  <p className="text-muted mb-2">
                    <strong>
                      Nashik Mumbai Pune Shirdi Chh. Sambhaji Nagar Cab Services
                    </strong>{" "}
                    provides:
                  </p>
                  <ul className="text-muted mb-2">
                    <li>Taxi &amp; cab booking services</li>
                    <li>Pick-up and drop transportation</li>
                    <li>Customer support for bookings</li>
                  </ul>
                  <p className="text-muted mb-0">
                    Service availability may vary by location.
                  </p>
                </div>

                {/* 3. User Responsibilities */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    3. User Responsibilities
                  </h2>
                  <p className="text-muted mb-2">Users agree to:</p>
                  <ul className="text-muted mb-2">
                    <li>Provide accurate booking details</li>
                    <li>Maintain good behavior with drivers</li>
                    <li>Not damage the vehicle or misuse services</li>
                    <li>Pay all applicable charges</li>
                  </ul>
                  <p className="text-muted mb-0">
                    Misconduct may result in denial of service.
                  </p>
                </div>

                {/* 4. Booking & Cancellation Policy */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    4. Booking &amp; Cancellation Policy
                  </h2>

                  <h3 className="h5 fw-semibold text-dark mb-2">Booking:</h3>
                  <ul className="text-muted mb-3">
                    <li>Bookings are accepted based on availability.</li>
                    <li>You may receive driver details before your ride.</li>
                  </ul>

                  <h3 className="h5 fw-semibold text-dark mb-2">
                    Cancellation:
                  </h3>
                  <ul className="text-muted mb-0">
                    <li>
                      Cancellation charges may apply depending on the booking
                      time/location.
                    </li>
                    <li>
                      If a driver arrives at pickup location and the passenger
                      doesn&rsquo;t show up, a no-show fee may apply.
                    </li>
                  </ul>
                </div>

                {/* 5. Payment Terms */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    5. Payment Terms
                  </h2>
                  <ul className="text-muted mb-0">
                    <li>
                      Payments can be made online or in cash (where available)
                    </li>
                    <li>
                      Extra charges may apply for tolls, waiting time, night
                      travel, and route changes
                    </li>
                  </ul>
                </div>

                {/* 6. Liability */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">6. Liability</h2>
                  <p className="text-muted mb-2">
                    <strong>
                      Nashik Mumbai Pune Shirdi Chh. Sambhaji Nagar Cab Services
                    </strong>{" "}
                    is not responsible for:
                  </p>
                  <ul className="text-muted mb-2">
                    <li>Loss of personal belongings in the cab</li>
                    <li>
                      Delays due to traffic, weather, or unforeseen conditions
                    </li>
                    <li>
                      Safety &amp; behavior of third-party drivers (we verify
                      partners but cannot guarantee actions)
                    </li>
                  </ul>
                  <p className="text-muted mb-0">
                    We will take reasonable measures to assist in resolving
                    issues.
                  </p>
                </div>

                {/* 7. Prohibited Activities */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    7. Prohibited Activities
                  </h2>
                  <p className="text-muted mb-2">Users shall not:</p>
                  <ul className="text-muted mb-0">
                    <li>Abuse staff or drivers</li>
                    <li>Engage in unlawful activities</li>
                    <li>Attempt hacking or misuse of our website</li>
                  </ul>
                </div>

                {/* 8. Termination */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">8. Termination</h2>
                  <p className="text-muted mb-0">
                    We reserve the right to suspend/terminate service access at
                    our discretion for violations of these terms.
                  </p>
                </div>

                {/* 9. Changes to Terms */}
                <div>
                  <h2 className="h4 fw-bold text-dark mb-3">
                    9. Changes to Terms
                  </h2>
                  <p className="text-muted mb-0">
                    We may update these terms at any time. Updated terms will be
                    posted on the website.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}