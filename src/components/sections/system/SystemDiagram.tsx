"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { BrainCircuit, FileText, Mail, Pause, Play } from "lucide-react";
import { useInView } from "motion/react";
import { initialEnquiryCount, knownContactEmails, sampleEnquiries, workflowStages } from "./system.data";
import styles from "./SystemDiagram.module.css";

type Stage = (typeof workflowStages)[number];
type StageState = "waiting" | "active" | "complete";
type StageProps = { state: StageState };
type Enquiry = (typeof sampleEnquiries)[number];
type EnquiryStageProps = StageProps & { enquiry: Enquiry };
const stageDuration = 1000;
const finishedStep = workflowStages.length + 1;
const framesPerEnquiry = finishedStep + 1;
const cycleFrames = framesPerEnquiry * sampleEnquiries.length;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

// The two states share space so the cards stay in place as the steps complete.
function Swap({ before, after }: { before: ReactNode; after: ReactNode }) {
  return <span className={styles.swap}>
    <span className={styles.before}>{before}</span>
    <span className={styles.after}>{after}</span>
  </span>;
}

function Module({ stage, state, children }: StageProps & { stage: Stage; children: ReactNode }) {
  return <section className={`${styles.module} ${styles[stage.id]}`} data-state={state}>
    <header className={styles.moduleHeader}>
      <h3>{stage.title}</h3>
      <span className={styles.stateDot} />
    </header>
    {children}
  </section>;
}

function Website({ state, enquiry }: EnquiryStageProps) {
  return <Module stage={workflowStages[0]} state={state}>
    <div className={styles.formPreview}>
      <FileText size={18} />
      <div>
        <strong>{enquiry.project}</strong>
        <p>{enquiry.name} · {enquiry.timeline}</p>
      </div>
    </div>
    <div className={styles.event}><Swap before="New sample enquiry" after={`Budget captured · ${enquiry.budget}`} /></div>
  </Module>;
}

function CRM({ state, enquiry }: EnquiryStageProps) {
  const contactOutcome = knownContactEmails.includes(enquiry.email)
    ? "Existing contact matched"
    : "New contact created";

  return <Module stage={workflowStages[1]} state={state}>
    <dl className={styles.cardFields}>
      <div><dt>Contact</dt><dd><Swap before="Awaiting enquiry" after={enquiry.name} /></dd></div>
      <div><dt>Assigned team</dt><dd><Swap before="—" after={enquiry.team} /></dd></div>
    </dl>
    <div className={styles.event}><Swap before="Waiting for an email match" after={contactOutcome} /></div>
  </Module>;
}

function Automation({ state, enquiry }: EnquiryStageProps) {
  return <Module stage={workflowStages[2]} state={state}>
    <div className={styles.formPreview}>
      <Mail size={18} />
      <div>
        <strong><Swap before="Follow-up email" after={`Re: ${enquiry.project}`} /></strong>
        <p><Swap before="Waiting for an assigned enquiry" after="Draft ready for review" /></p>
      </div>
    </div>
    <div className={styles.event}><Swap before="No sales task yet" after={`Task: ${enquiry.task}`} /></div>
  </Module>;
}

const chartPath = "M0 43 L30 35 L60 39 L90 23 L120 30 L150 19 L180 25 L210 15";

function Analytics({ state, enquiry, index }: EnquiryStageProps & { index: number }) {
  const total = initialEnquiryCount + index;
  const chartEnd = 13 - index * 4;
  return <Module stage={workflowStages[3]} state={state}>
    <div className={styles.metric}><div><p>Website enquiries</p><strong><Swap before={total} after={total + 1} /></strong><span className={`${styles.increment} ${styles.after}`}>+1</span></div><span className={styles.metricPeriod}>This month</span></div>
    <svg className={styles.chart} viewBox="0 0 240 51" preserveAspectRatio="none">
      {[8, 25, 42].map((y) => <path key={y} d={`M0 ${y} H240`} className={styles.chartGrid} />)}
      <path d={`${chartPath} L240 ${chartEnd}`} className={styles.before} />
      <path d={`${chartPath} L240 ${chartEnd - 4}`} className={styles.after} />
    </svg>
    <dl className={styles.cardFields}>
      <div><dt>{enquiry.project}</dt><dd><Swap before={enquiry.projectCount} after={enquiry.projectCount + 1} /></dd></div>
      <div><dt>{enquiry.source}</dt><dd><Swap before={enquiry.sourceCount} after={enquiry.sourceCount + 1} /></dd></div>
    </dl>
  </Module>;
}

const coreTraces = [
  { stage: 1, d: "M8 14 H17 L22 22", x: 8, y: 14 },
  { stage: 2, d: "M42 22 L47 14 H56", x: 56, y: 14 },
  { stage: 3, d: "M22 42 L17 50 H8", x: 8, y: 50 },
  { stage: 4, d: "M42 42 L47 50 H56", x: 56, y: 50 },
] as const;

function DataCore({ step, running }: { step: number; running: boolean }) {
  return <div className={styles.hub} data-running={running}>
    <svg className={styles.coreSymbol} viewBox="0 0 64 64" fill="none">
      {coreTraces.map(({ stage, d, x, y }) => <g key={stage}>
        <path d={d} className={styles.coreTrace} />
        <path d={d} pathLength={1} className={styles.corePacket} data-active={step === stage} data-incoming={stage === 1} />
        <circle cx={x} cy={y} r="2.4" className={styles.corePort} data-active={step === stage} />
      </g>)}
      <BrainCircuit x={21} y={21} width={22} height={22} className={styles.brainIcon} />
    </svg>
    <strong>Workflow brain</strong>
  </div>;
}

function Connections({ side, step }: { side: "left" | "right"; step: number }) {
  const left = side === "left";
  const topStep = left ? 1 : 2;
  const bottomStep = left ? 3 : 4;
  const top = left ? "M0 24 Q50 24 50 37 T100 50" : "M0 50 Q50 50 50 37 T100 24";
  const bottom = left ? "M100 50 Q50 50 50 63 T0 76" : "M0 50 Q50 50 50 63 T100 76";
  return <svg className={`${styles.connections} ${left ? styles.leftConnections : styles.rightConnections}`} viewBox="0 0 100 100" preserveAspectRatio="none">
    <path d={top} className={styles.wire} /><path d={bottom} className={styles.wire} />
    <path d={top} pathLength="1" className={styles.signal} data-active={step === topStep} />
    <path d={bottom} pathLength="1" className={styles.signal} data-active={step === bottomStep} />
  </svg>;
}

function subscribeToVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function isPageVisible() { return document.visibilityState === "visible"; }

function subscribeToMotion(callback: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function prefersReducedMotion() { return window.matchMedia(reducedMotionQuery).matches; }
function getServerSnapshot() { return false; }

export function SystemDiagram() {
  const captionId = useId();
  const diagramRef = useRef<HTMLDivElement>(null);
  const inView = useInView(diagramRef);
  const pageVisible = useSyncExternalStore(subscribeToVisibility, isPageVisible, getServerSnapshot);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, getServerSnapshot);
  const [paused, setPaused] = useState(false);
  const [frame, setFrame] = useState(0);
  const playing = inView && pageVisible && !paused && !reducedMotion;
  const displayedFrame = reducedMotion ? finishedStep : frame;
  const enquiryIndex = Math.floor(displayedFrame / framesPerEnquiry);
  const enquiry = sampleEnquiries[enquiryIndex];
  const step = displayedFrame % framesPerEnquiry;
  const complete = step === finishedStep;
  const activeStage = workflowStages[step - 1];
  const delay = complete ? 3000 : stageDuration;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setFrame((current) => (current + 1) % cycleFrames), delay);
    return () => window.clearTimeout(timer);
  }, [playing, frame, delay]);

  function stateFor(stage: number): StageState {
    if (step === stage) return "active";
    return step > stage ? "complete" : "waiting";
  }

  const status = complete
    ? "Enquiry routed, reply and task prepared, reporting updated."
    : activeStage?.progress ?? "Next enquiry ready to process.";

  return <div className={styles.monitor}>
    <figure className={styles.figure} aria-labelledby={captionId} aria-describedby={`${captionId}-description`}>
      <figcaption className={styles.controls}>
        <span id={captionId} className={styles.caption}>
          Example workflow with sample data
        </span>
        <button
          type="button"
          className={styles.pauseButton}
          aria-label={paused ? "Resume workflow animation" : "Pause workflow animation"}
          title={paused ? "Resume animation" : "Pause animation"}
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
        <span className={styles.runStatus} aria-hidden="true">{status}</span>
        <span id={`${captionId}-description`} className="sr-only">
          A website redesign enquiry is linked to an existing contact and goes to Web projects.
          A CRM integration enquiry creates a new contact and goes to the Automation team.
          Each generates a different follow-up draft and task, and updates the overall, project and source totals.
        </span>
      </figcaption>
      <div className={styles.diagram} ref={diagramRef} data-step={step} data-playing={playing} aria-hidden="true">
        <DataCore step={step} running={Boolean(activeStage)} />
        <Connections side="left" step={step} /><Connections side="right" step={step} />
        <Website state={stateFor(1)} enquiry={enquiry} /><CRM state={stateFor(2)} enquiry={enquiry} />
        <Automation state={stateFor(3)} enquiry={enquiry} /><Analytics state={stateFor(4)} enquiry={enquiry} index={enquiryIndex} />
      </div>
    </figure>
  </div>;
}
