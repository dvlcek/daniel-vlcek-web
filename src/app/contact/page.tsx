import { pageMetadata } from "@/lib/metadata";
import { ContactPage } from "@/components/contact/ContactPage";
import { Footer } from "@/components/layout/Footer";

export const metadata = pageMetadata("Contact & Free Strategy Call", "Book a free 30-minute strategy call with Daniel VLKO to discuss what slows your team down, which systems need to connect and what to build first.", "/contact");

export default function Contact() {
  return (
    <>
      <ContactPage />
      <Footer bookingHref="#booking" launchAware />
    </>
  );
}
