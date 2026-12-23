import { useState, type ReactNode } from "react";
import { ArrowRight, Check, ChevronRight, Circle, Clock3, FileText, Mail, SquareCheck } from "lucide-react";
import { analyticsPeriods, enquiry, existingLead, projects, stages, workflowEvents, type DemoState, type View, type WorkspaceSelection } from "./system.data";
import styles from "./SystemDiagram.module.css";

type ViewProps = {
  view: Exclude<View, "workflow">;
  demo: DemoState;
  selection: WorkspaceSelection;
  select: (patch: Partial<WorkspaceSelection>) => void;
  onReview: () => void;
  onTask: (id: string) => void;
  open: (view: View, source: string) => void;
};

function Row({ title, meta, active, onClick }: { title: string; meta: string; active: boolean; onClick: () => void }) {
  return <button type="button" className={styles.row} aria-pressed={active} onClick={onClick}>
    <span><strong>{title}</strong><small>{meta}</small></span><ChevronRight size={16} aria-hidden="true" />
  </button>;
}

function Fields({ entries }: { entries: [string, string][] }) {
  return <dl className={styles.fields}>{entries.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>;
}

function Detail({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <div className={styles.detail}>
    <p className={styles.eyebrow}>{label}</p>
    <h3>{title}</h3>
    {children}
  </div>;
}

function Empty({ children }: { children: ReactNode }) {
  return <p className={styles.empty}>{children}</p>;
}

function Crm({ demo, selection, select }: ViewProps) {
  const hasLead = demo.reached >= stages.crm;
  const showingNorthline = hasLead && selection.lead === "northline";
  const record = showingNorthline ? enquiry : existingLead;
  const leads = hasLead ? [enquiry, existingLead] : [existingLead];

  return <div className={styles.crmView}>
    <dl className={`${styles.metrics} ${styles.crmMetrics}`}>
      <div><dt>Open leads</dt><dd>{leads.length}</dd></div>
      <div><dt>New</dt><dd>{Number(hasLead)}</dd></div>
      <div><dt>Qualified</dt><dd>1</dd></div>
    </dl>
    <div className={styles.split}>
      <div className={styles.list}>
        <table className={styles.leadTable} aria-label="Demo lead pipeline">
          <thead><tr><th scope="col">Company</th><th scope="col">Stage</th></tr></thead>
          <tbody>{leads.map(lead => {
            const isNew = lead === enquiry;
            return <tr key={lead.company} data-selected={lead === record}>
              <td><button type="button" className={styles.leadButton} aria-pressed={lead === record} onClick={() => select({ lead: isNew ? "northline" : "cedarworks" })}>
                <strong>{lead.company}</strong><small>{lead.name}</small>
              </button></td>
              <td><span className={styles.leadStage} data-new={isNew}>{isNew ? "New" : "Qualified"}</span></td>
            </tr>;
          })}</tbody>
        </table>
      </div>
      <Detail label={showingNorthline ? "New lead" : "Qualified lead"} title={record.company}>
        <Fields entries={[
          ["Contact", record.name], ["Email", record.email], ["Project", record.project],
          ["Potential value", record.budget], ["Assigned category", record.team], ["Source", record.source],
        ]} />
      </Detail>
    </div>
  </div>;
}

function Inbox({ demo, selection, select, onReview }: ViewProps) {
  const received = demo.reached >= stages.website;
  const drafted = demo.reached >= stages.draft;
  const showDraft = drafted && selection.message === "draft";
  if (!received) return <Empty>The website enquiry will appear here as soon as the workflow captures it.</Empty>;

  return <div className={styles.split}>
    <div className={styles.list}>
      <Row title={enquiry.project} meta={`${enquiry.name} · Inbound enquiry`} active={!showDraft} onClick={() => select({ message: "enquiry" })} />
      {drafted && <Row title={`Re: ${enquiry.project}`} meta={demo.reviewed ? "Draft · Reviewed" : "Draft · Needs review"} active={showDraft} onClick={() => select({ message: "draft" })} />}
    </div>
    <Detail label={showDraft ? "Follow-up draft" : "Inbound enquiry"} title={showDraft ? `Re: ${enquiry.project}` : enquiry.project}>
      <p className={styles.meta}>{showDraft ? "To" : "From"} {enquiry.name} · {enquiry.company}</p>
      {showDraft ? <>
        <p>Hi Maya, thanks for reaching out. Could you share which pages need to launch first and who will be approving the scope? Then we can map the six-week timeline together.</p>
        <button type="button" className={styles.action} aria-pressed={demo.reviewed} onClick={onReview}><Check size={16} />{demo.reviewed ? "Reviewed · Undo" : "Mark as reviewed"}</button>
      </> : <p>We’re planning a website redesign for Northline Studio. We’d like to launch within six weeks and have a budget of {enquiry.budget}. Can we discuss the scope?</p>}
    </Detail>
  </div>;
}

function Projects({ demo, selection, select, onTask }: ViewProps) {
  const project = projects[selection.project];
  const tasks = project.tasks.filter(({ id }) => id !== "northline-scope" || demo.reached >= stages.task);
  const completed = tasks.filter(({ id }) => demo.tasksDone.includes(id)).length;
  const progress = Math.round(project.progress + (100 - project.progress) * completed / tasks.length);

  return <div className={styles.split}>
    <div className={styles.list}>
      {projects.map(({ name, status }, index) => <Row key={name} title={name} meta={status} active={selection.project === index} onClick={() => select({ project: index })} />)}
    </div>
    <Detail label={project.status} title={project.name}>
      <p>{project.description}</p>
      <label className={styles.projectProgress}>
        <span>Project progress <strong>{progress}%</strong></span>
        <progress value={progress} max={100} />
      </label>
      <ul className={styles.tasks}>
        {tasks.map(({ id, label, due }) => <li key={id}><label className={styles.task}>
          <input type="checkbox" checked={demo.tasksDone.includes(id)} onChange={() => onTask(id)} />
          <span>{label}</span><small>{due}</small>
        </label></li>)}
      </ul>
    </Detail>
  </div>;
}

function Analytics({ demo, selection, select }: ViewProps) {
  const [metric, setMetric] = useState<"enquiries" | "runs">("enquiries");
  const data = analyticsPeriods[selection.period];
  const extra = Number(demo.reached >= stages.analytics);
  const series = data[metric];
  const values = series.map((value, index) => value + (index === series.length - 1 ? extra : 0));
  const count = data.enquiries.reduce((total, value) => total + value, extra);
  const runs = data.runs.reduce((total, value) => total + value, extra);
  const metricLabel = metric === "enquiries" ? "enquiries" : "runs";
  const active = selection.point ?? values.length - 1;
  const scale = Math.ceil(Math.max(...values) / 5) * 5;
  const minutes = data.savedMins + extra * 6;
  const saved = `${Math.floor(minutes / 60)}h ${minutes % 60}m`;

  return <div className={styles.analyticsView}>
    <div className={styles.reportControls}>
      <span>Illustrative demo data</span>
      <div className={styles.segmentControl} role="group" aria-label="Reporting period">
        {(Object.keys(analyticsPeriods) as Array<keyof typeof analyticsPeriods>).map((period) => <button key={period} type="button" aria-pressed={period === selection.period} onClick={() => select({ period, point: null })}>{period}</button>)}
      </div>
    </div>
    <div className={styles.metrics}>
      {[
        ["Website enquiries", count],
        ["Converted leads", `${data.converted} · ${Math.round(data.converted / count * 100)}%`],
        ["Workflow executions", runs],
        ["Example time saved", saved],
      ].map(([label, value]) => <div key={label}><span>{label}</span><strong key={value} className={styles.metricValue}>{value}</strong></div>)}
    </div>
    <div className={styles.chart} role="group" aria-label="Activity by interval">
      <div className={styles.chartCaption}>
        <div className={styles.chartToggle} role="group" aria-label="Chart metric">
          <button type="button" aria-pressed={metric === "enquiries"} onClick={() => { setMetric("enquiries"); select({ point: null }); }}>Enquiries</button>
          <button type="button" aria-pressed={metric === "runs"} onClick={() => { setMetric("runs"); select({ point: null }); }}>Workflow runs</button>
        </div>
        <span>{data.unit} {active + 1} · {values[active]} {metricLabel}</span>
      </div>
      <div className={styles.bars}>
        {values.map((value, index) => <button key={index} type="button" aria-label={`${data.unit} ${index + 1}, ${value} ${metricLabel}`} aria-pressed={active === index} onClick={() => select({ point: index })}>
          <span className={styles.barTrack}><span style={{ height: `${value / scale * 100}%` }} /></span>
          <span>{data.unit} {index + 1}</span>
        </button>)}
      </div>
    </div>
  </div>;
}

function Activity({ demo, selection, select }: ViewProps) {
  if (!demo.reached) return <Empty>Workflow events appear here in the order they happen.</Empty>;

  const active = selection.event ?? demo.reached - 1;
  const event = workflowEvents[active];
  return <div className={styles.split}>
    <div className={styles.list}>
      {workflowEvents.slice(0, demo.reached).map(({ title, system }, index) => <Row key={title} title={title} meta={system} active={active === index} onClick={() => select({ event: index })} />)}
    </div>
    <Detail label={event.system} title={event.title}>
      <p>{event.detail}</p>
      <Fields entries={[["Scenario", enquiry.project], ["Company", enquiry.company], ["Workflow step", `${active + 1} of ${stages.complete}`]]} />
    </Detail>
  </div>;
}

function Website({ demo }: ViewProps) {
  const captured = demo.reached >= stages.website;
  return <Detail label={captured ? "Enquiry captured" : "Sample form submission"} title={enquiry.project}>
    <p className={styles.meta}><FileText size={16} /> {enquiry.company} · Marketing website</p>
    <Fields entries={[
      ["Name", enquiry.name], ["Email", enquiry.email], ["Budget range", enquiry.budget],
      ["Preferred timeline", enquiry.timeline], ["Campaign source", enquiry.source], ["Status", captured ? "Captured" : "Queued for capture"],
    ]} />
  </Detail>;
}

function Automation({ demo, open, select }: ViewProps) {
  const drafted = demo.reached >= stages.draft;
  const taskCreated = demo.reached >= stages.task;
  return <div className={styles.split}>
    <Detail label="Inbox handoff" title="Follow-up draft">
      <p className={styles.meta}><Mail size={16} /> {drafted ? demo.reviewed ? "Reviewed" : "Ready for review" : "Waiting for CRM record"}</p>
      <p>The workflow prepares a draft using the enquiry scope and timeline.</p>
      <button type="button" className={styles.action} onClick={() => {
        select({ message: drafted ? "draft" : "enquiry" });
        open("inbox", "");
      }}>Open Inbox <ArrowRight size={15} /></button>
    </Detail>
    <Detail label="Projects handoff" title="Scoping task">
      <p className={styles.meta}>{taskCreated ? demo.tasksDone.includes("northline-scope") ? <SquareCheck size={16} /> : <Clock3 size={16} /> : <Circle size={16} />} {taskCreated ? demo.tasksDone.includes("northline-scope") ? "Completed" : "Assigned to Web projects" : "Waiting for draft"}</p>
      <p>{enquiry.task}.</p>
      <button type="button" className={styles.action} onClick={() => {
        select({ project: 0 });
        open("projects", "");
      }}>Open Projects <ArrowRight size={15} /></button>
    </Detail>
  </div>;
}

const views = { crm: Crm, inbox: Inbox, projects: Projects, analytics: Analytics, activity: Activity, website: Website, automation: Automation };

export default function WorkspaceViews(props: ViewProps) {
  const Panel = views[props.view];
  return <Panel {...props} />;
}
