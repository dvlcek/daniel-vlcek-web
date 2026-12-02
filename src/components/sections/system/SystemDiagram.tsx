"use client";

import { lazy, Suspense, useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { Activity, ArrowRight, AudioLines, BarChart3, Check, ChevronRight, CirclePause, FolderKanban, Globe2, Inbox, Play, RotateCcw, UsersRound, Workflow, X, Zap } from "lucide-react";
import { AnimatePresence, motion, useInView, useIsPresent } from "motion/react";
import { BrandSymbol } from "@/components/ui/BrandLogo";
import { enquiry, stages, workflowEvents, type DemoState, type View, type WorkspaceSelection } from "./system.data";
import styles from "./SystemDiagram.module.css";

const WorkspaceViews = lazy(() => import("./WorkspaceViews"));
const dock = [
  { id: "workflow", label: "Workflow", tip: "Watch the enquiry workflow", Icon: Workflow },
  { id: "crm", label: "CRM", tip: "Inspect company and contact records", Icon: UsersRound },
  { id: "inbox", label: "Inbox", tip: "Review enquiries and drafts", Icon: Inbox },
  { id: "projects", label: "Projects", tip: "View projects and tasks", Icon: FolderKanban },
  { id: "analytics", label: "Analytics", tip: "Explore demo reporting", Icon: BarChart3 },
  { id: "activity", label: "Activity", tip: "Inspect workflow events", Icon: Activity },
] as const;

const nodes = [
  { id: "website", title: "Website", Icon: Globe2, stage: stages.website, through: stages.website, label: "Capture", pending: "Capture a new enquiry", detail: enquiry.project },
  { id: "crm", title: "CRM", Icon: UsersRound, stage: stages.crm, through: stages.crm, label: "Route", pending: "Match and route the lead", detail: enquiry.company },
  { id: "automation", title: "Automation", Icon: Zap, stage: stages.draft, through: stages.task, label: "Prepare", pending: "Prepare follow-up and task", detail: "Draft reply and scoping task" },
  { id: "analytics", title: "Analytics", Icon: BarChart3, stage: stages.analytics, through: stages.analytics, label: "Measure", pending: "Update website reporting", detail: "Enquiry added to reporting" },
] as const;

const wiredPaths = [
  { path: "M0 24 C50 24 48 50 100 50", x: 0, y: 24 },
  { path: "M0 50 C52 50 50 24 100 24", x: 100, y: 24 },
  { path: "M100 50 C48 50 50 76 0 76", x: 0, y: 76 },
  { path: "M0 50 C52 50 50 76 100 76", x: 100, y: 76 },
];

const motionQuery = "(prefers-reduced-motion: reduce)";
const headerClearance = 104;
const getServerSnapshot = () => false;

function subscribeToMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function subscribeToVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

const prefersReducedMotion = () => window.matchMedia(motionQuery).matches;
const isPageVisible = () => document.visibilityState === "visible";

function WorkflowView({ step, running, id, headingId, open }: {
  step: number;
  running: boolean;
  id: string;
  headingId: string;
  open: (view: View, source: string) => void;
}) {
  const completed = step === stages.complete;
  const event = workflowEvents[step - 1];

  return <>
    <div className={styles.overviewHeader}>
      <div>
        <p className={styles.eyebrow}>Enquiry intake</p>
        <h2 id={headingId} tabIndex={-1}>From enquiry to action</h2>
      </div>
      <span className={styles.scenario}><Globe2 size={14} /> Website enquiry <ArrowRight size={13} /> Sales handoff</span>
    </div>

    <div className={styles.diagram} data-playing={running}>
      {wiredPaths.map(({ path, x, y }, index) => {
        const node = nodes[index];
        const active = step >= node.stage && step <= node.through;
        return <svg key={node.id} className={`${styles.connection} ${styles[node.id]} ${index % 2 ? styles.rightWire : styles.leftWire}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={path} className={styles.wire} vectorEffect="non-scaling-stroke" />
          <path key={active ? step : "idle"} d={path} pathLength="1" className={styles.signal} data-active={active} vectorEffect="non-scaling-stroke" />
          <circle cx={x} cy={y} r="2" className={styles.port} data-active={active} />
        </svg>;
      })}

      <div className={styles.engine} data-active={running}>
        <div className={styles.engineMark}><BrandSymbol size={43} /></div>
        <strong>VLKO Engine</strong>
        <span>Workflow orchestration</span>
      </div>

      {nodes.map(({ id: nodeId, title, Icon, stage, through, label, pending, detail }, index) => {
        const status = step > through ? "Done" : step >= stage ? "Processing" : "Ready";
        const source = `${id}-node-${nodeId}`;
        return <button key={nodeId} id={source} type="button" className={`${styles.node} ${styles[nodeId]}`} data-active={status === "Processing"} aria-labelledby={`${source}-name`} aria-describedby={`${source}-status ${source}-detail`} onClick={() => open(nodeId, source)}>
          <span className={styles.nodeTop}>
            <span className={styles.nodeIcon}><Icon size={17} aria-hidden="true" /></span>
            <span id={`${source}-status`} className={styles.nodeStatus} data-status={status}>{status === "Done" && <Check size={12} />}{status}</span>
          </span>
          <span id={`${source}-name`} className={styles.nodeName}>{title} <ChevronRight size={15} aria-hidden="true" /></span>
          <span id={`${source}-detail`} className={styles.nodeDetail}>{step >= stage ? detail : pending}</span>
          <span className={styles.mobileStep}>{index + 1}. {label}</span>
        </button>;
      })}
    </div>

    <div className={styles.run}>
      <span className={styles.runIcon} data-completed={completed}>{completed ? <Check size={16} /> : <AudioLines size={17} />}</span>
      <div className={styles.runText}>
        <strong aria-live={completed ? "polite" : "off"}>{event?.title ?? "Ready to process enquiry"}</strong>
        <span>{enquiry.company} · {enquiry.project}</span>
      </div>
      <div className={styles.progress} role="progressbar" aria-label="Workflow progress" aria-valuemin={0} aria-valuemax={stages.complete} aria-valuenow={step}>
        <span>{step} / {stages.complete} steps</span>
        <div className={styles.segments} aria-hidden="true">{workflowEvents.map(({ title }, index) => <i key={title} data-done={index < step} />)}</div>
      </div>
    </div>
  </>;
}

function WorkspaceScene({ headingId, reducedMotion, children, ref }: { headingId: string; reducedMotion: boolean; children: ReactNode; ref?: Ref<HTMLElement> }) {
  const present = useIsPresent();
  return <motion.section
    ref={ref}
    className={styles.view}
    aria-labelledby={headingId}
    aria-hidden={present ? undefined : true}
    inert={!present}
    initial={reducedMotion ? false : { opacity: 0, y: 5, scale: .99 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={reducedMotion ? undefined : { opacity: 0, y: -3, scale: .997, transition: { duration: .14 } }}
    transition={{ duration: reducedMotion ? 0 : .3, ease: [.22, 1, .36, 1] }}
  >
    {children}
  </motion.section>;
}

function WorkspacePanel({ headingId, title, close, children }: { headingId: string; title: string; close: () => void; children: ReactNode }) {
  return <>
    <header className={styles.panelHeader}>
      <div><p className={styles.eyebrow}>Demo workspace</p><h2 id={headingId} tabIndex={-1}>{title}</h2></div>
      <button type="button" className={styles.iconButton} aria-label={`Close ${title}`} title="Back to workflow" onClick={close}><X size={20} /></button>
    </header>
    <Suspense fallback={<p className={styles.empty} role="status">Loading {title}…</p>}>
      {children}
    </Suspense>
  </>;
}

export function SystemDiagram() {
  const id = useId();
  const monitor = useRef<HTMLDivElement>(null);
  const dockButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const returnTo = useRef("");
  const focusNext = useRef("");
  const [view, setView] = useState<View>("workflow");
  const [run, setRun] = useState({ step: 0, reached: 0 });
  const [playPreference, setPlayPreference] = useState<boolean | null>(null);
  const [reviewed, setReviewed] = useState(false);
  const [tasksDone, setTasksDone] = useState<DemoState["tasksDone"]>([]);
  const [selection, setSelection] = useState<WorkspaceSelection>({
    lead: "northline", message: "enquiry", project: 0, period: "30 days", point: null, event: null,
  });
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, getServerSnapshot);
  const visible = useSyncExternalStore(subscribeToVisibility, isPageVisible, getServerSnapshot);
  const inView = useInView(monitor, { amount: "some", margin: `-${headerClearance}px 0px 0px 0px` });
  const wantsPlay = playPreference ?? !reducedMotion;
  const playing = wantsPlay && inView && visible && run.step < stages.complete;
  const activeModule = view === "automation" || view === "website" ? "workflow" : view;
  const title = dock.find(({ id: module }) => module === view)?.label ?? (view === "website" ? "Website" : "Automation");
  const headingId = `${id}-heading-${view}`;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setRun(({ step, reached }) => ({ step: step + 1, reached: Math.max(reached, step + 1) }));
    }, run.step === 0 ? 1050 : 1250);
    return () => window.clearTimeout(timer);
  }, [playing, run.step]);

  useEffect(() => {
    if (!focusNext.current) return;
    const target = document.getElementById(focusNext.current);
    focusNext.current = "";
    if (!target) return;
    target.focus({ preventScroll: true });

    const { top, bottom } = target.getBoundingClientRect();
    if (target.id === headingId && monitor.current && monitor.current.getBoundingClientRect().top < headerClearance) {
      monitor.current.scrollIntoView({ block: "start", behavior: "instant" });
    } else if (top < headerClearance || bottom > window.innerHeight - 20) {
      target.scrollIntoView({ block: top < headerClearance ? "start" : "nearest", behavior: "instant" });
    }
  }, [headingId]);

  function goToWorkflow(source = returnTo.current) {
    focusNext.current = source || `${id}-heading-workflow`;
    setView("workflow");
  }

  function open(next: View, source: string) {
    if (next === view) {
      if (next !== "workflow") goToWorkflow(source);
      return;
    }

    if (next === "workflow") {
      goToWorkflow(`${id}-heading-workflow`);
      return;
    }

    if (source) returnTo.current = source;
    focusNext.current = `${id}-heading-${next}`;
    setView(next);
  }

  function replay() {
    // Replay the same enquiry without duplicating its records or discarding local edits.
    setRun(({ reached }) => ({ step: 0, reached }));
    setPlayPreference(true);
  }

  function handleDockKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = dock.length - 1;
    const next = {
      ArrowRight: (index + 1) % dock.length,
      ArrowLeft: (index + last) % dock.length,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    dockButtons.current[next]?.focus();
  }

  const complete = run.step === stages.complete;

  return <div ref={monitor} className={styles.monitor} data-systems-experience onKeyDown={(event) => {
    if (event.key === "Escape" && !event.defaultPrevented && view !== "workflow") {
      event.preventDefault();
      goToWorkflow();
    }
  }}>
    <div className={styles.surface}>
      <div className={styles.systemBar}>
        <div className={styles.brand}>
          <BrandSymbol size={24} />
          <strong>VLKO Systems</strong>
          <span className={styles.workspaceName}>Workspace</span>
        </div>
        <div className={styles.systemActions}>
          <span className={styles.operational}><i /> Systems operational</span>
          <span className={styles.demoBadge}>Interactive demo</span>
          <div className={styles.playback}>
            <button type="button" className={styles.iconButton} aria-label={wantsPlay && !complete ? "Pause workflow" : "Play workflow"} title={wantsPlay && !complete ? "Pause workflow" : "Play workflow"} onClick={() => complete ? replay() : setPlayPreference(!wantsPlay)}>
              {wantsPlay && !complete ? <CirclePause size={17} /> : <Play size={16} />}
            </button>
            <button type="button" className={styles.iconButton} aria-label="Replay workflow" title="Replay workflow" onClick={replay}><RotateCcw size={16} /></button>
          </div>
        </div>
      </div>

      <div className={styles.workspace} id={`${id}-workspace`}>
        <AnimatePresence initial={false} mode="popLayout">
          <WorkspaceScene key={view} headingId={headingId} reducedMotion={reducedMotion}>
            {view === "workflow" ? <WorkflowView step={run.step} running={playing} id={id} headingId={headingId} open={open} /> :
              <WorkspacePanel headingId={headingId} title={title} close={() => goToWorkflow()}>
                <WorkspaceViews view={view} demo={{ reached: run.reached, reviewed, tasksDone }} selection={selection} select={(patch) => setSelection((current) => ({ ...current, ...patch }))} onReview={() => setReviewed((current) => !current)} onTask={(task) => setTasksDone((current) => current.includes(task) ? current.filter((value) => value !== task) : [...current, task])} open={open} />
              </WorkspacePanel>}
          </WorkspaceScene>
        </AnimatePresence>
      </div>

      <div className={styles.dockArea}>
        <nav className={styles.dock} aria-label="VLKO Systems modules">
          {dock.map(({ id: module, label, tip, Icon }, index) => {
            const active = activeModule === module;
            const source = `${id}-dock-${module}`;
            return <button key={module} type="button" id={source} ref={(element) => { dockButtons.current[index] = element; }} aria-current={active ? "true" : undefined} aria-controls={`${id}-workspace`} aria-labelledby={`${source}-label`} aria-describedby={`${source}-tip`} className={styles.dockButton} onClick={() => open(module, source)} onKeyDown={(event) => handleDockKey(event, index)}>
              <span className={styles.dockIcon}><Icon size={20} aria-hidden="true" /></span>
              <span id={`${source}-label`} className={styles.dockLabel}>{label}</span>
              <span id={`${source}-tip`} className={styles.tooltip} role="tooltip">{tip}</span>
            </button>;
          })}
        </nav>
      </div>
    </div>
  </div>;
}
