import { Map, MessagesSquare, MonitorCheck, Search, SlidersHorizontal } from "lucide-react";

export const processSteps = [
  {
    title: "Understand",
    description: "We look at how your business runs and where time gets lost.",
    icon: MessagesSquare,
  },
  {
    title: "Prioritise",
    description: "Together we choose the problem worth solving first.",
    icon: Search,
  },
  {
    title: "Plan",
    description: "You get a clear scope, price and timeline before work starts.",
    icon: Map,
  },
  {
    title: "Build",
    description: "Your team tries the system early, so it fits real work.",
    icon: MonitorCheck,
  },
  {
    title: "Improve",
    description: "With a support plan, the system changes as your needs do.",
    icon: SlidersHorizontal,
  },
] as const;
