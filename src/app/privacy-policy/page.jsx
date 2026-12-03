import React from "react";
import { CommonBanner } from "@/components/ui/cards";
import innerPageBg from "../../../public/images/common-banner.avif";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  staticData: {
    title:
      "Privacy Policy | Nashik Mumbai Pune Shirdi Chh. Sambhaji Nagar Cab Services",
    description:
      "Read the Privacy Policy of Nashik Mumbai Pune Shirdi Chh. Sambhaji Nagar Cab Services to understand how we collect, use, store, and safeguard your personal data.",
    keywords: [
      "Privacy Policy Nashik Mumbai Cabs",
      "Nashik Mumbai Pune Shirdi Chh. Sambhaji Nagar Cab Services Privacy Policy",
      "Cab Booking Data Protection Nashik",
      "Taxi Service Privacy Terms",
    ],
    image: "/images/about-banner.jpg",
  },
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbPaths = [
    { label: "Home", url: "/" },
    { label: "Privacy Policy", url: "/privacy-policy" },
  ];

  return (
    <main>
      <CommonBanner
        title="Privacy Policy"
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
                {/* 1. Introduction */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">1. Introduction</h2>
                  <p className="text-muted mb-2">
                    <strong>
                      Nashik Mumbai Pune Shirdi Chh. Sambhaji Nagar Cab Services
                    </strong>{" "}
                    (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;)
                    respects your privacy and is committed to protecting your
                    personal information. This Privacy Policy explains how we
                    collect, use, store, and safeguard your data when you visit
                    our website or use our taxi/cab booking services.
                  </p>
                  <p className="text-muted mb-0">
                    By using our website or services, you agree to the practices
                    described in this policy.
                  </p>
                </div>

                {/* 2. Information We Collect */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    2. Information We Collect
                  </h2>

                  <h3 className="h5 fw-semibold text-dark mb-2">
                    Personal Information
                  </h3>
                  <p className="text-muted mb-2">
                    We may collect the following personal information when you
                    use our service:
                  </p>
                  <ul className="text-muted mb-3">
                    <li>Name</li>
                    <li>Phone number</li>
                    <li>Email address</li>
                    <li>Pickup &amp; drop location</li>
                    <li>GPS location (with permission)</li>
                    <li>
                      Payment information (processed securely through payment
                      partners)
                    </li>
                    <li>
                      Any information voluntarily shared with us through forms
                      or chat
                    </li>
                  </ul>

                  <h3 className="h5 fw-semibold text-dark mb-2">
                    Non-Personal Information
                  </h3>
                  <p className="text-muted mb-2">We may also collect:</p>
                  <ul className="text-muted mb-0">
                    <li>Browser type and version</li>
                    <li>Device information</li>
                    <li>IP address</li>
                    <li>Cookies and usage data</li>
                    <li>Referring website pages</li>
                  </ul>
                </div>

                {/* 3. How We Use Your Information */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    3. How We Use Your Information
                  </h2>
                  <p className="text-muted mb-2">
                    We use your information for:
                  </p>
                  <ul className="text-muted mb-0">
                    <li>Booking and managing cab services</li>
                    <li>Providing driver &amp; ride details</li>
                    <li>Payment processing</li>
                    <li>Sending booking updates/notifications</li>
                    <li>Customer support</li>
                    <li>Improving website performance &amp; user experience</li>
                    <li>Safety, verification, and fraud prevention</li>
                  </ul>
                </div>

                {/* 4. Sharing of Information */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    4. Sharing of Information
                  </h2>
                  <p className="text-muted mb-2">
                    We do not sell or rent your personal information.
                  </p>
                  <p className="text-muted mb-2">
                    We may share information only with:
                  </p>
                  <ul className="text-muted mb-0">
                    <li>Drivers &amp; service partners to fulfill bookings</li>
                    <li>Payment gateway providers</li>
                    <li>Legal authorities (if required by law)</li>
                    <li>
                      Service providers (SMS/Email API, hosting, analytics,
                      etc.)
                    </li>
                  </ul>
                </div>

                {/* 5. Cookies & Tracking Technologies */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    5. Cookies &amp; Tracking Technologies
                  </h2>
                  <p className="text-muted mb-2">We use cookies to:</p>
                  <ul className="text-muted mb-2">
                    <li>Improve website functionality</li>
                    <li>Analyze user behavior</li>
                    <li>Personalize your experience</li>
                  </ul>
                  <p className="text-muted mb-0">
                    You can disable cookies in your browser settings, but some
                    features may not work properly.
                  </p>
                </div>

                {/* 6. Data Security */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    6. Data Security
                  </h2>
                  <p className="text-muted mb-2">
                    We take appropriate security measures to protect your
                    information from:
                  </p>
                  <ul className="text-muted mb-2">
                    <li>Unauthorized access</li>
                    <li>Loss or misuse</li>
                    <li>Alteration or destruction</li>
                  </ul>
                  <p className="text-muted mb-0">
                    However, no online transmission is 100% secure.
                  </p>
                </div>

                {/* 7. Third-party Links */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    7. Third-party Links
                  </h2>
                  <p className="text-muted mb-0">
                    Our website may contain links to external sites. We are not
                    responsible for their content or privacy practices. Please
                    review their policies separately.
                  </p>
                </div>

                {/* 8. Children’s Privacy */}
                <div className="mb-4 pb-3 border-bottom">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    8. Children&rsquo;s Privacy
                  </h2>
                  <p className="text-muted mb-0">
                    Our services are not intended for individuals under 18 years
                    old. We do not knowingly collect data from minors.
                  </p>
                </div>

                {/* 9. Your Rights */}
                <div>
                  <h2 className="h4 fw-bold text-dark mb-3">9. Your Rights</h2>
                  <p className="text-muted mb-2">You have the right to:</p>
                  <ul className="text-muted mb-0">
                    <li>Request access to your data</li>
                    <li>Correct or update your data</li>
                    <li>Request deletion of your data (where applicable)</li>
                    <li>Withdraw consent (for marketing communications)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
