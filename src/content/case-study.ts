import type { ServiceSlug } from "./services";

/*
 * The skeleton of every case study. The parts stay the same; the client's
 * problem sets the angle, and the angle sets the order and the labels.
 * How to fill it in: docs/website/CASE_STUDY_PLAYBOOK.md
 */

/** The second half is set in the accent colour on its own line. */
export type SplitHeading = readonly [string, string];
type Item = { title: string; description: string };

export type CaseStudyStory = {
  angle: ServiceSlug;
  /** The whole story for someone who reads nothing else. */
  glance: { before: string; built: string; now: string };
  /** The situation before the project, in the client's terms. */
  before: { heading: SplitHeading; paragraphs: readonly string[] };
  /** Choices and their reasons: evidence of judgement, not a feature list. */
  decision: { heading: SplitHeading; items: readonly Item[] };
  /** One real job from start to finish. */
  path: { heading: SplitHeading; intro: string; steps: readonly Item[] };
  parts?: { heading: SplitHeading; items: readonly Item[] };
  /** Exceptions, handoffs and what stays with people. */
  control: {
    heading: SplitHeading;
    paragraphs: readonly string[];
    branch: { from: string; options: readonly [Item, Item]; note?: string };
  };
  change: {
    heading: SplitHeading;
    columns: readonly [string, string];
    rows: readonly { before: string; after: string }[];
    /** Where the comparison comes from, and what it does not claim. */
    basis: string;
  };
  after?: { heading: SplitHeading; paragraphs: readonly string[] };
  /** Situations a similar company would recognise. */
  fit: readonly string[];
  relatedSlugs: readonly string[];
};

export type Beat = "before" | "decision" | "path" | "parts" | "control" | "change" | "after";

export const caseStudyAngles: Record<ServiceSlug, readonly Beat[]> = {
  // Owners ask: will it carry the whole job? Show the job, then what is behind it.
  "custom-software": ["before", "decision", "path", "parts", "control", "change", "after"],
  // Teams ask: what runs alone, and who is responsible? Control comes right after the workflow.
  "automation-ai": ["before", "path", "control", "decision", "parts", "change", "after"],
  // Visitors come first: direction and screens, then where each request goes.
  "web-development": ["before", "decision", "path", "control", "parts", "change", "after"],
};

export function getBeats(story: CaseStudyStory) {
  return caseStudyAngles[story.angle].filter(beat => story[beat]);
}
