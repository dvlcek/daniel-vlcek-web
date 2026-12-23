import type { CSSProperties } from "react";
import { envelope } from "@/components/drawings/Drawing";
import { DrawOnEnter } from "@/components/drawings/DrawOnEnter";
import d from "@/components/drawings/drawings.module.css";
import a from "./art.module.css";

const tick = "M-5 0L-1.5 3.5L5.5 -4";
const wait = (ms: number) => ({ "--pulse-delay": `${ms}ms` }) as CSSProperties;

/* A connection, plus the light that runs along it. */
function Route({ path, delay }: { path: string; delay: number }) {
  return (
    <>
      <path className={d.line} d={path} />
      <path className={a.pulse} style={wait(delay)} pathLength="1" d={path} />
    </>
  );
}

const inputs = [
  { label: "Email", icon: <path d={envelope} transform="translate(-13 -9) scale(.43)" vectorEffect="non-scaling-stroke" /> },
  { label: "Web form", icon: <path d="M-12 -10H12V10H-12ZM-12 -4H12M-7 2H4" /> },
  { label: "Document", icon: <path d="M-9 -12H3L9 -6V12H-9ZM3 -12V-6H9M-4 1H4M-4 6H4" /> },
];
const outputs = ["CRM updated", "Reply ready", "Task assigned"];

function Person({ x, y }: { x: number; y: number }) {
  return (
    <g className={d.accent} transform={`translate(${x} ${y})`}>
      <circle r="17" /><circle cy="-4.5" r="4.5" /><path d="M-9 9.5Q0 -1 9 9.5" />
    </g>
  );
}

function Output({ x, y, width, label }: { x: number; y: number; width: number; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={d.shape} width={width} height="52" rx="10" />
      <text className={a.text} x="18" y="31">{label}</text>
      <path className={`${d.accent} ${a.settle}`} style={wait(2100)} d={tick} transform={`translate(${width - 24} 27)`} strokeWidth="2" />
    </g>
  );
}

/* Clear cases pass straight through; a person decides the rest. */
export function WorkflowArt() {
  const shared = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <DrawOnEnter>
      <div role="img" aria-label="Illustration: emails, web forms and documents are read and sorted by AI. Clear cases continue automatically and a person checks the unsure ones. Then the CRM is updated, a reply is ready and a task is assigned.">
        <svg className={`${a.art} ${a.wide}`} viewBox="0 0 1120 342" {...shared}>
          <Route path="M190 61H240Q260 61 260 81V151Q260 171 280 171H350" delay={200} />
          <Route path="M190 171H350" delay={350} />
          <Route path="M190 281H240Q260 281 260 261V191Q260 171 280 171H350" delay={500} />
          <Route path="M560 151H600Q620 151 620 131V81Q620 61 640 61H950" delay={1100} />
          <Route path="M560 191H600Q620 191 620 211V261Q620 281 640 281H670" delay={1100} />
          <Route path="M870 281H950" delay={1700} />
          <Route path="M910 61V281M910 171H950" delay={1700} />
          <text className={a.small} x="650" y="48">Clear cases</text>
          <text className={a.small} x="634" y="222">Unsure</text>
          {inputs.map(({ label, icon }, index) => (
            <g key={label} transform={`translate(0 ${31 + index * 110})`}>
              <rect className={d.shape} x="1" width="189" height="60" rx="10" />
              <g className={d.line} transform="translate(34 30)">{icon}</g>
              <text className={a.text} x="64" y="35">{label}</text>
            </g>
          ))}
          <rect className={d.shape} x="350" y="111" width="210" height="120" rx="12" />
          <text className={a.strong} x="372" y="146">AI reads and sorts</text>
          <path className={d.faint} d="M372 166H538" />
          <text className={a.small} x="372" y="190">Finds the details,</text>
          <text className={a.small} x="372" y="210">prepares the next step</text>
          <rect className={a.wash} x="670" y="236" width="200" height="90" rx="12" />
          <Person x={704} y={281} />
          <text className={a.strong} x="734" y="277">You decide</text>
          <text className={a.small} x="734" y="297">Check, edit, approve</text>
          {outputs.map((label, index) => <Output key={label} x={950} y={35 + index * 110} width={169} label={label} />)}
        </svg>

        <svg className={`${a.art} ${a.tall}`} viewBox="0 0 340 596" {...shared}>
          <Route path="M52 66V80Q52 92 64 92H158Q170 92 170 104V118" delay={200} />
          <Route path="M170 66V118" delay={350} />
          <Route path="M288 66V80Q288 92 276 92H182Q170 92 170 104V118" delay={500} />
          <Route path="M30 212V569M30 449H60M30 509H60M30 569H60" delay={1200} />
          <Route path="M225 212V268" delay={1100} />
          <Route path="M225 350V376Q225 388 213 388H30" delay={1600} />
          <text className={a.small} x="42" y="244">Clear cases</text>
          <text className={a.small} x="237" y="244">Unsure</text>
          {inputs.map(({ label, icon }, index) => (
            <g key={label} transform={`translate(${index * 118} 0)`}>
              <rect className={d.shape} x="1" y="1" width="102" height="65" rx="10" />
              <g className={d.line} transform="translate(52 23)">{icon}</g>
              <text className={a.text} x="52" y="54" textAnchor="middle">{label}</text>
            </g>
          ))}
          <rect className={d.shape} x="1" y="118" width="338" height="94" rx="12" />
          <text className={a.strong} x="20" y="150">AI reads and sorts</text>
          <text className={a.small} x="20" y="174">Finds the details,</text>
          <text className={a.small} x="20" y="193">prepares the next step</text>
          <rect className={a.wash} x="110" y="268" width="229" height="82" rx="12" />
          <Person x={144} y={309} />
          <text className={a.strong} x="174" y="305">You decide</text>
          <text className={a.small} x="174" y="326">Check, edit, approve</text>
          {outputs.map((label, index) => <Output key={label} x={60} y={423 + index * 60} width={279} label={label} />)}
        </svg>
      </div>
    </DrawOnEnter>
  );
}

const panel = { viewBox: "0 0 320 230", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;

/* Three moments of one enquiry. The visible steps beside them carry the meaning. */
export function EnquiryCapture() {
  return (
    <DrawOnEnter tone="light">
      <svg className={`${a.art} ${a.onLight}`} {...panel}>
        <rect className={d.faint} x="18" y="1" width="284" height="60" rx="10" />
        <rect className={d.shape} x="1" y="18" width="318" height="211" rx="12" />
        <path className={d.line} d={envelope} transform="translate(22 38) scale(.5)" vectorEffect="non-scaling-stroke" />
        <text className={a.strong} x="64" y="54">New enquiry</text>
        <path className={d.faint} d="M1 78H319" />
        <text className={a.text} x="22" y="108">“Hello, we’re moving our office</text>
        <text className={a.text} x="22" y="130">next month. About 20 desks.</text>
        <text className={a.text} x="22" y="152">What would that cost?”</text>
        <path className={d.faint} d="M22 184H120M22 202H84" />
      </svg>
    </DrawOnEnter>
  );
}

export function EnquiryDraft() {
  const rows = [["Type", "Office move"], ["Size", "About 20 desks"], ["When", "Next month"]];
  return (
    <DrawOnEnter tone="light">
      <svg className={`${a.art} ${a.onLight}`} {...panel}>
        <rect className={d.shape} x="1" y="1" width="318" height="228" rx="12" />
        <text className={a.strong} x="22" y="36">Prepared by AI</text>
        <path className={d.faint} d="M1 56H319" />
        {rows.map(([label, value], index) => (
          <g key={label}>
            <text className={a.small} x="22" y={86 + index * 30}>{label}</text>
            <text className={a.text} x="112" y={86 + index * 30}>{value}</text>
          </g>
        ))}
        <rect className={a.wash} x="12" y="164" width="296" height="46" rx="8" />
        <text className={a.small} x="22" y="192">Address</text>
        <text className={a.accentText} x="112" y="192">Missing, please check</text>
      </svg>
    </DrawOnEnter>
  );
}

export function EnquiryApproval() {
  return (
    <DrawOnEnter tone="light">
      <svg className={`${a.art} ${a.onLight}`} {...panel}>
        <rect className={d.shape} x="1" y="1" width="318" height="228" rx="12" />
        <text className={a.strong} x="22" y="36">Your reply</text>
        <path className={d.faint} d="M1 56H319" />
        <text className={a.text} x="22" y="86">“Thanks for getting in touch.</text>
        <text className={a.text} x="22" y="108">Which address are you moving to?</text>
        <text className={a.text} x="22" y="130">I’ll send you a quote today.”</text>
        <path className={`${d.accent} ${d.trace}`} pathLength="1" d="M22 115H221" />
        <rect className={a.solid} x="22" y="166" width="150" height="42" rx="21" />
        <text className={a.solidText} x="97" y="192" textAnchor="middle">Approve and send</text>
        <text className={a.small} x="194" y="192">Edit</text>
      </svg>
    </DrawOnEnter>
  );
}
