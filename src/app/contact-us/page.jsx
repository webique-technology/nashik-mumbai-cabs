import ContactPageComp from "./ContactPage";

import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  staticData: {
    title: "Contact Us 24/7 | Nashik Cab & Airport Taxi Booking",
    description:
      "Contact Nashik Mumbai Pune Shirdi Chh. Sambhajinagar Airport Cabs 24/7 at +91 92258 99899 or WhatsApp for instant outstation, local & airport taxi bookings.",
    keywords: [
      "Contact Nashik Cab Service",
      "Nashik Taxi Booking Phone Number",
      "24/7 Cab Service Nashik",
      "Nashik Airport Taxi Contact Number",
      "Nashik to Mumbai Cab Booking Number",
      "Outstation Taxi Inquiry Nashik",
      "Nashik Mumbai Cabs Office Address",
    ],
    image: "https://nashikmumbaicabs.com/images/og-banner.jpg", // Replace with "/images/contact-banner.jpg" if available
  },
  path: "/contact", // Change back to "/contact-us" ONLY if your folder is app/contact-us
});

export default function ContactPage() {
  return (
    <>
      <ContactPageComp />
    </>
  );
}
