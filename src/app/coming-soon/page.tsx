import { pageMetadata } from "@/lib/metadata";
import { ComingSoon } from "@/components/launch/ComingSoon";
import { Footer } from "@/components/layout/Footer";

export const metadata = pageMetadata("Website launch in progress", "Custom software, automation and websites by Daniel VLKO. The full website is being updated. Book a free strategy call.", "/coming-soon", { index: false, follow: false });

export default function ComingSoonPage() {
  return (
    <div className="relative isolate bg-[#020405]">
      <ComingSoon />
      <Footer variant="launch" />
    </div>
  );
}
