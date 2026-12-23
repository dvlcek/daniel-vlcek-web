import { CustomSoftwarePage } from "@/components/services/CustomSoftwarePage";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("custom-software");

export const metadata = pageMetadata(
  service.name,
  "Custom web and mobile applications, internal platforms, CRM systems and client portals, built around how your team works.",
  "/services/custom-software",
);

export default function CustomSoftware() {
  return <CustomSoftwarePage />;
}
