import { connection } from "next/server";
import { isComingSoonEnabled } from "@/lib/site";
import { HeaderNavigation } from "./HeaderNavigation";
import { getPortfolioNavigation } from "@/lib/portfolio-navigation";

export async function Header({ launchAware = false, showBookingArrow = true }: {
  launchAware?: boolean;
  showBookingArrow?: boolean;
}) {
  if (launchAware) await connection();
  return <HeaderNavigation workHref={getPortfolioNavigation().workHref} launch={launchAware && isComingSoonEnabled()} showBookingArrow={showBookingArrow} />;
}
