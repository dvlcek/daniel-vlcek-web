import { AutomationPage } from "@/components/services/AutomationPage";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("automation-ai");

export const metadata = pageMetadata(
  service.name,
  "Reduce manual work and connect your tools with workflow automation, API integrations and AI assistants with human review where it matters.",
  "/services/automation-ai",
);

export default function AutomationAI() {
  return <AutomationPage />;
}
