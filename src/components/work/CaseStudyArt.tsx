import type { ReactNode } from "react";
import { DrawOnEnter } from "@/components/drawings/DrawOnEnter";
import { envelope } from "@/components/drawings/Drawing";
import d from "@/components/drawings/drawings.module.css";
import a from "@/components/services/art/art.module.css";

const tick = "M-5 0L-1.5 3.5L5.5 -4";
const Tick = ({ x, y }: { x: number; y: number }) => <path className={d.accent} d={tick} transform={`translate(${x} ${y})`} strokeWidth="2" />;
const frame = <rect className={d.shape} x="1" y="1" width="298" height="198" rx="12" />;

/* Mini Sklady */
const reserve = (
  <>
    {frame}
    <text className={a.strong} x="20" y="34">Choose a unit</text>
    {Array.from({ length: 8 }, (_, index) => {
      const x = 20 + (index % 4) * 66, y = 52 + Math.floor(index / 4) * 48;
      return <rect key={index} className={index === 5 ? a.wash : [1, 4, 7].includes(index) ? d.faint : a.raised} x={x} y={y} width="62" height="44" rx="4" />;
    })}
    <Tick x={117} y={122} />
    <text className={a.small} x="20" y="176">Start date</text>
    <text className={a.accentText} x="96" y="176">1 March</text>
  </>
);
const pay = (
  <>
    {frame}
    <text className={a.strong} x="20" y="34">Monthly payment</text>
    <path className={d.faint} d="M1 52H299M20 92H280M20 132H280" />
    {["1 March", "1 April"].map((date, index) => (
      <g key={date}>
        <text className={a.text} x="20" y={77 + index * 40}>{date}</text>
        <text className={a.small} x="118" y={77 + index * 40}>Invoice sent</text>
        <Tick x={270} y={73 + index * 40} />
      </g>
    ))}
    <text className={a.small} x="20" y="157">1 May</text>
    <text className={a.small} x="118" y="157">Next</text>
  </>
);
const getIn = (
  <>
    <rect className={d.shape} x="1" y="28" width="130" height="170" rx="4" />
    <path className={d.line} d="M16 198V44H116V198M16 100H116" />
    <path className={d.faint} d="M16 58H116M16 72H116M16 86H116" />
    <path className={`${d.accent} ${d.trace}`} pathLength="1" d="M160 114H116" />
    <rect className={d.shape} x="160" y="1" width="139" height="198" rx="18" />
    <path className={d.line} d="M218 14H242" />
    <text className={a.small} x="178" y="56">Your access code</text>
    <rect className={a.wash} x="176" y="92" width="107" height="44" rx="8" />
    <text className={a.strong} x="229.5" y="120" textAnchor="middle" style={{ fontSize: 21, letterSpacing: ".16em" }}>4729</text>
    <path className={d.faint} d="M178 160H262M178 174H236" />
  </>
);
const manage = (
  <>
    {frame}
    <text className={a.strong} x="20" y="34">Rentals</text>
    <path className={d.faint} d="M1 52H299M1 88H299M1 124H299M1 160H299" />
    {[["Unit 12", "Paid"], ["Unit 14", "Paid"], ["Unit 15", "Check"], ["Unit 16", "Free"]].map(([unit, state], index) => (
      <g key={unit}>
        {state === "Check" && <rect className={a.wash} x="8" y="129" width="284" height="26" rx="6" />}
        <text className={a.text} x="20" y={75 + index * 36}>{unit}</text>
        <path className={d.faint} d={`M100 ${70 + index * 36}H${[176, 162, 170, 130][index]}`} />
        <text className={state === "Check" ? a.accentText : a.small} x="280" y={75 + index * 36} textAnchor="end">{state}</text>
      </g>
    ))}
  </>
);

/* Pokračuj Studio */
const lookAround = (
  <>
    {frame}
    <path className={d.line} d="M30 156L54 104H246L270 156Z" />
    {Array.from({ length: 7 }, (_, index) => (
      <g key={index}>
        <path className={d.faint} d={`M${72 + index * 26} 114V146`} />
        <path className={index === 3 ? d.accent : d.line} d={`M${66 + index * 26} ${[126, 136, 122, 130, 140, 124, 134][index]}H${78 + index * 26}`} strokeWidth="4" />
      </g>
    ))}
    <rect className={a.raised} x="110" y="30" width="80" height="52" rx="5" />
    <path className={`${d.accent} ${d.trace}`} pathLength="1" d="M120 56H130L136 44L146 68L154 50L160 56H180" />
    <path className={d.line} d="M150 82V104M58 46H88V104H58ZM212 46H242V104H212ZM10 174H290" />
    <circle className={d.line} cx="73" cy="82" r="9" /><circle className={d.line} cx="227" cy="82" r="9" />
    <circle className={d.faint} cx="73" cy="59" r="4" /><circle className={d.faint} cx="227" cy="59" r="4" />
  </>
);
const prices = (
  <>
    {frame}
    <text className={a.strong} x="20" y="34">Services and prices</text>
    <path className={d.faint} d="M1 52H299M1 100H299M1 148H299" />
    <rect className={a.wash} x="8" y="58" width="284" height="36" rx="7" />
    {["Recording", "Mixing", "Mastering"].map((name, index) => (
      <g key={name}>
        <text className={index ? a.text : a.accentText} x="20" y={81 + index * 48}>{name}</text>
        <path className={index ? d.line : d.accent} d={`M238 ${76 + index * 48}H280`} strokeWidth="3" />
      </g>
    ))}
  </>
);
const request = (
  <>
    {frame}
    <text className={a.strong} x="20" y="34">What is it about?</text>
    <circle className={d.line} cx="30" cy="66" r="8" />
    <text className={a.text} x="50" y="71">I have a question</text>
    <circle className={d.accent} cx="30" cy="98" r="8" /><circle className={d.dot} cx="30" cy="98" r="4" />
    <text className={a.accentText} x="50" y="103">I’d like to book a session</text>
    <rect className={a.solid} x="20" y="136" width="96" height="40" rx="20" />
    <text className={a.solidText} x="68" y="161" textAnchor="middle">Send</text>
    <path className={d.line} d={envelope} transform="translate(246 142) scale(.55)" vectorEffect="non-scaling-stroke" />
    <path className={`${d.accent} ${d.trace}`} pathLength="1" d="M128 156H232M225 149L232 156L225 163" />
  </>
);

/* Lead Intelligence */
const collect = (
  <>
    {frame}
    <text className={a.strong} x="20" y="34">Open request</text>
    <path className={d.faint} d="M1 52H299M20 76H268M20 92H236" />
    <rect className={a.wash} x="12" y="106" width="276" height="34" rx="6" />
    <text className={a.accentText} x="22" y="128">“We enter every order twice.”</text>
    <text className={a.small} x="20" y="172">Source and date saved</text>
    <Tick x={270} y={168} />
  </>
);
const score = (
  <>
    {frame}
    <text className={a.strong} x="20" y="34">Why it ranks here</text>
    <path className={d.faint} d="M1 52H299" />
    {[["Clear request", 118], ["Good fit", 92], ["Next step", 64]].map(([label, width], index) => (
      <g key={label}>
        <text className={a.text} x="20" y={82 + index * 32}>{label}</text>
        <path className={d.faint} d={`M150 ${77 + index * 32}H280`} strokeWidth="5" />
        <path className={`${d.accent} ${d.trace}`} pathLength="1" d={`M150 ${77 + index * 32}H${150 + Number(width)}`} strokeWidth="5" />
      </g>
    ))}
    <text className={a.small} x="20" y="180">Seen before? No</text>
  </>
);
const decide = (
  <>
    {frame}
    <g className={d.accent} transform="translate(42 46)"><circle r="21" /><circle cy="-5.5" r="5.5" /><path d="M-11 12Q0 -1 11 12" /></g>
    <text className={a.strong} x="78" y="43">Your decision</text>
    <text className={a.small} x="78" y="62">Source checked</text>
    <path className={d.faint} d="M1 90H299" />
    <rect className={a.solid} x="20" y="112" width="112" height="42" rx="21" />
    <text className={a.solidText} x="76" y="138" textAnchor="middle">Approve</text>
    <rect className={d.line} x="146" y="112" width="134" height="42" rx="21" />
    <text className={a.text} x="213" y="138" textAnchor="middle">Keep in review</text>
  </>
);
const handOver = (
  <>
    {frame}
    <text className={a.small} x="20" y="32">CRM</text>
    <text className={a.strong} x="20" y="56">New lead</text>
    <path className={d.faint} d="M1 74H299" />
    {["Request and source", "Reasons for the score", "Next step"].map((label, index) => (
      <g key={label}><Tick x={30} y={99 + index * 32} /><text className={a.text} x="48" y={104 + index * 32}>{label}</text></g>
    ))}
  </>
);

/** One drawing per step, in the same order. A project without drawings shows its steps as a line. */
const caseStudyArt: Partial<Record<string, readonly ReactNode[]>> = {
  "mini-sklady": [reserve, pay, getIn, manage],
  "pokracuj-studio": [lookAround, prices, request],
  "ai-automation-systems": [collect, score, decide, handOver],
};

export function hasCaseStudyArt(slug: string) {
  return Boolean(caseStudyArt[slug]);
}

export function CaseStudyArt({ slug, step, tone }: { slug: string; step: number; tone: "light" | "dark" }) {
  const drawing = caseStudyArt[slug]?.[step];
  return drawing && (
    <DrawOnEnter tone={tone}>
      <svg className={`${a.art} ${tone === "light" ? a.onLight : ""}`} viewBox="0 0 300 200" fill="none"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{drawing}</svg>
    </DrawOnEnter>
  );
}
