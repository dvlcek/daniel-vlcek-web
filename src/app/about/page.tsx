import { AboutPage } from "@/components/about/AboutPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Daniel — Your Technical Partner",
  "Meet Daniel VLKO and see how he works with business owners to find bottlenecks, build websites and connected systems, and plan for ongoing care.",
  "/about",
);

export default function About() {
  return <AboutPage />;
}
