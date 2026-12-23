import { WebsitesPage } from "@/components/services/WebsitesPage";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("web-development");

export const metadata = pageMetadata(
  service.name,
  "Custom websites and e-commerce for B2B and service businesses: clear structure, fast pages and a direct path to enquiry, booking or purchase.",
  "/services/web-development",
);

export default function WebDevelopment() {
  return <WebsitesPage />;
}
