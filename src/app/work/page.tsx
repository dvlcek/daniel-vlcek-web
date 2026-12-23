import { redirect } from "next/navigation";
import { WorkIndex } from "@/components/work/WorkIndex";
import { getPortfolioEntries, getPublishedProjects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Selected Work", "See the business problems behind selected web development, custom software and automation projects, and how I approached them.", "/work", { index: getPublishedProjects().length > 0 });

export default function WorkPage() {
  const projects = getPublishedProjects();
  if (projects.length === 0) redirect("/#work");
  return <WorkIndex entries={getPortfolioEntries()} />;
}
