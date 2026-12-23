import { AboutPage } from "@/components/about/AboutPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Daniel",
  "Daniel VLKO designs, builds and maintains custom software and automation for growing businesses. Background, approach and how we work together.",
  "/about",
);

export default function About() {
  return <AboutPage />;
}
