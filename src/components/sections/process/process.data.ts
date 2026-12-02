import { Activity, ClipboardList, CodeXml, ListChecks, Map, MessagesSquare, MonitorCheck, Rocket, SlidersHorizontal, Workflow } from "lucide-react";

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "We discuss how you work today and agree on the problem to solve.",
    from: MessagesSquare,
    to: ListChecks,
  },
  {
    number: "02",
    title: "Architect",
    description: "We map how your tools will work together and agree on what to build first.",
    from: Workflow,
    to: Map,
  },
  {
    number: "03",
    title: "Build",
    description: "I build and test in milestones so you can review progress and give feedback.",
    from: CodeXml,
    to: MonitorCheck,
  },
  {
    number: "04",
    title: "Launch",
    description: "I verify the live system and walk you through how to run it.",
    from: Rocket,
    to: ClipboardList,
  },
  {
    number: "05",
    title: "Evolve",
    description: "With an agreed support plan, I monitor the system and improve it as your needs change.",
    from: Activity,
    to: SlidersHorizontal,
  },
] as const;
