import { envelope } from "@/components/drawings/Drawing";
import { DrawOnEnter } from "@/components/drawings/DrawOnEnter";
import d from "@/components/drawings/drawings.module.css";
import a from "./art.module.css";

const tick = "M-5 0L-1.5 3.5L5.5 -4";
const chair = "M-15 -34V4M15 -34V4M-15 -34Q0 -40 15 -34M-15 -18Q0 -23 15 -18M-19 4H19V11H-19ZM-16 11L-19 36M16 11L19 36";
const table = "M-34 -12H34V-5H-34ZM-28 -5L-31 34M28 -5L31 34M-28 6H28";
const lamp = "M-14 -14L-8 -34H8L14 -14ZM0 -14V32M-13 32H13";

/* The visitor's side in front, the business side already informed. */
export function FrontDoorArt() {
  return (
    <DrawOnEnter>
      <svg className={`${a.art} ${a.scene}`} viewBox="0 0 560 490" fill="none" strokeLinecap="round" strokeLinejoin="round" role="img"
        aria-label="Illustration: a shop website on a computer, an appointment booked on a phone, and the new booking arriving in the business calendar.">
        <rect className={d.shape} x="1" y="1" width="484" height="352" rx="12" />
        <path className={d.faint} d="M1 36H485M18 18H19M30 18H31M42 18H43" />
        <rect className={d.faint} x="150" y="10" width="186" height="17" rx="8.5" />
        <path className={d.line} d="M24 60H66" />
        <path className={d.faint} d="M230 60H262M280 60H312M330 60H362" />
        <text className={a.strong} style={{ fontSize: 27, fontWeight: 500, letterSpacing: "-.04em" }} x="24" y="120">Made to last.</text>
        <text className={a.strong} style={{ fontSize: 27, fontWeight: 500, letterSpacing: "-.04em" }} x="24" y="150">Built for you.</text>
        <path className={d.faint} d="M24 172H176M24 184H138" />
        <rect className={a.solid} x="24" y="200" width="112" height="34" rx="17" />
        <text className={a.solidText} x="80" y="222" textAnchor="middle">Shop now</text>
        <g transform="translate(284 164) scale(1.75)" className={d.line}><path d={table} vectorEffect="non-scaling-stroke" /></g>
        <path className={d.faint} d="M210 224H470" />
        {[{ x: 24, item: chair }, { x: 146, item: lamp }, { x: 268, item: table }].map(({ x, item }) => (
          <g key={x}>
            <rect className={a.raised} x={x} y="254" width="110" height="99" rx="8" />
            <path className={d.line} d={item} transform={`translate(${x + 55} 303)`} />
          </g>
        ))}
        <path className={d.line} d="M12 353H474" />

        <path className={`${d.accent} ${d.trace}`} pathLength="1" d="M390 434H342" />
        <rect className={d.shape} x="390" y="134" width="168" height="346" rx="22" />
        <path className={d.line} d="M460 148H490" />
        <text className={a.strong} x="410" y="190">Pick a day</text>
        {Array.from({ length: 20 }, (_, index) => {
          const x = 418 + (index % 5) * 28, y = 224 + Math.floor(index / 5) * 32;
          return index === 13
            ? <g key={index}><circle className={a.wash} cx={x} cy={y} r="13" /><path className={d.accent} d={tick} transform={`translate(${x} ${y})`} /></g>
            : <circle key={index} className={index < 4 || index === 9 ? d.faint : d.line} cx={x} cy={y} r="4" />;
        })}
        <path className={d.faint} d="M410 350H538" />
        <text className={a.text} x="410" y="380">Thursday 10:00</text>
        <rect className={a.solid} x="410" y="414" width="128" height="40" rx="20" />
        <text className={a.solidText} x="474" y="439" textAnchor="middle">Book</text>

        <rect className={a.wash} x="30" y="382" width="312" height="104" rx="12" />
        <text className={a.small} x="50" y="412">Your calendar</text>
        <text className={a.strong} x="50" y="438">New booking</text>
        <text className={a.text} x="50" y="464">Thursday 10:00</text>
        <g transform="translate(308 434)"><circle className={d.accent} r="15" /><path className={d.accent} d={tick} strokeWidth="2" /></g>
      </svg>
    </DrawOnEnter>
  );
}

const frame = { viewBox: "0 0 340 356", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;

/* The dashed counter joins up across the three drawings on wide screens. */
function Counter() {
  return (
    <>
      <path className={d.slot} d="M0 178H340" />
      <path className={`${d.accent} ${d.trace}`} pathLength="1" d="M160 128V212" />
      <path className={d.accent} d="M153 205L160 212L167 205" />
    </>
  );
}

export function BookingExchange() {
  return (
    <DrawOnEnter>
      <svg className={a.art} {...frame}>
        <Counter />
        <rect className={d.shape} x="1" y="1" width="302" height="140" rx="12" />
        <text className={a.strong} x="22" y="34">Choose a time</text>
        {["9:00", "10:00", "11:30"].map((time, index) => (
          <g key={time}>
            <rect className={index === 1 ? a.wash : a.raised} x={22 + index * 88} y="54" width="76" height="34" rx="17" />
            <text className={index === 1 ? a.accentText : a.text} x={60 + index * 88} y="75" textAnchor="middle">{time}</text>
          </g>
        ))}
        <path className={d.faint} d="M22 112H130" />
        <rect className={d.shape} x="1" y="214" width="302" height="141" rx="12" />
        <text className={a.strong} x="22" y="246">Team calendar</text>
        <path className={d.faint} d="M22 266H282M22 300H282M22 334H282M76 266V340" />
        <text className={a.small} x="22" y="288">9:00</text>
        <text className={a.small} x="22" y="322">10:00</text>
        <rect className={a.wash} x="86" y="305" width="186" height="25" rx="6" />
        <text className={a.accentText} x="98" y="322">New appointment</text>
      </svg>
    </DrawOnEnter>
  );
}

export function OrderExchange() {
  return (
    <DrawOnEnter>
      <svg className={a.art} {...frame}>
        <Counter />
        <rect className={d.shape} x="1" y="1" width="302" height="140" rx="12" />
        <rect className={a.raised} x="22" y="22" width="84" height="98" rx="8" />
        <path className={d.line} d={chair} transform="translate(64 70)" />
        <text className={a.strong} x="126" y="42">Oak chair</text>
        <path className={d.faint} d="M126 58H214" />
        <rect className={a.solid} x="126" y="82" width="112" height="36" rx="18" />
        <text className={a.solidText} x="182" y="105" textAnchor="middle">Buy</text>
        <rect className={d.shape} x="1" y="214" width="302" height="141" rx="12" />
        <text className={a.strong} x="22" y="246">Order 42</text>
        {["Paid", "Stock updated", "Invoice sent"].map((label, index) => (
          <g key={label}>
            <path className={d.accent} d={tick} transform={`translate(30 ${273 + index * 28})`} strokeWidth="2" />
            <text className={a.text} x="48" y={278 + index * 28}>{label}</text>
          </g>
        ))}
      </svg>
    </DrawOnEnter>
  );
}

export function QuestionExchange() {
  return (
    <DrawOnEnter>
      <svg className={a.art} {...frame}>
        <Counter />
        <rect className={d.shape} x="1" y="1" width="302" height="140" rx="12" />
        <text className={a.strong} x="22" y="34">Ask a question</text>
        <rect className={a.raised} x="22" y="50" width="260" height="38" rx="8" />
        <text className={a.text} x="36" y="74">Do you deliver to Vienna?</text>
        <rect className={a.solid} x="22" y="100" width="80" height="28" rx="14" />
        <text className={a.solidText} x="62" y="119" textAnchor="middle">Send</text>
        <rect className={d.shape} x="1" y="214" width="302" height="141" rx="12" />
        <text className={a.strong} x="22" y="246">Customer record</text>
        <path className={d.line} d={envelope} transform="translate(22 264) scale(.4)" vectorEffect="non-scaling-stroke" />
        <text className={a.text} x="58" y="278">Question saved</text>
        <rect className={a.wash} x="14" y="298" width="276" height="42" rx="8" />
        <rect className={d.accent} x="26" y="311" width="16" height="16" rx="4" />
        <text className={a.accentText} x="58" y="324">Reply today</text>
      </svg>
    </DrawOnEnter>
  );
}
