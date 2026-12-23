import { DrawOnEnter } from "@/components/drawings/DrawOnEnter";
import d from "@/components/drawings/drawings.module.css";
import a from "./art.module.css";

const tick = "M-5 0L-1.5 3.5L5.5 -4";

/* One order, seen by the office, by the person on site and by the client. */
export function OneOrderArt() {
  const card = (x: number, y: number) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
      <rect className={a.raised} width="100" height="56" rx="7" />
      <path className={d.faint} d="M12 20H70M12 36H48" />
    </g>
  );

  return (
    <DrawOnEnter>
      <svg className={`${a.art} ${a.scene}`} viewBox="0 0 560 490" fill="none" strokeLinecap="round" strokeLinejoin="round" role="img"
        aria-label="Illustration: the same order shown in the office workspace, in a mobile app on site and in the client portal.">
        <rect className={d.shape} x="1" y="1" width="470" height="340" rx="12" />
        <path className={d.faint} d="M1 40H471M112 40V341" />
        <text className={a.text} x="18" y="26">Your workspace</text>
        <text className={a.small} x="18" y="72">Customers</text>
        <text className={a.accentText} x="18" y="104">Orders</text>
        <text className={a.small} x="18" y="136">Team</text>
        <text className={a.small} x="18" y="168">Reports</text>
        <path className={d.accent} d="M2 90V108" />

        <text className={a.small} x="127" y="68">New</text>
        <text className={a.small} x="243" y="68">In progress</text>
        <text className={a.small} x="359" y="68">Done</text>
        {card(127, 82)}{card(127, 148)}{card(127, 214)}{card(243, 148)}{card(243, 214)}{card(359, 148)}
        <path className={`${d.accent} ${d.trace}`} pathLength="1" d="M343 110H460Q470 110 470 120V190" />
        <path className={`${d.accent} ${d.trace}`} pathLength="1" d="M243 110Q235 110 235 118V306" />
        <rect className={a.wash} x="243" y="82" width="100" height="56" rx="7" />
        <text className={a.text} x="254" y="108">Order 42</text>
        <path className={d.accent} d="M254 122H306" />

        <rect className={d.shape} x="28" y="306" width="336" height="150" rx="12" />
        <text className={a.small} x="48" y="338">Client portal</text>
        <text className={a.strong} x="48" y="364">Order 42</text>
        <path className={d.faint} d="M54 396H338" />
        <path className={`${d.accent} ${d.trace}`} pathLength="1" d="M54 396H243" />
        <g className={a.wash}><circle cx="54" cy="396" r="6" /><circle cx="149" cy="396" r="6" /><circle cx="243" cy="396" r="6" /></g>
        <circle className={d.shape} cx="338" cy="396" r="6" />
        <text className={a.small} x="48" y="432">Received</text>
        <text className={a.small} x="344" y="432" textAnchor="end">Ready</text>

        <rect className={d.shape} x="396" y="190" width="162" height="298" rx="22" />
        <path className={d.line} d="M462 204H492" />
        <text className={a.small} x="416" y="238">On site</text>
        <text className={a.strong} x="416" y="264">Order 42</text>
        {[296, 330, 364].map((y, index) => (
          <g key={y}>
            <rect className={index < 2 ? a.wash : d.faint} x="416" y={y - 9} width="18" height="18" rx="5" />
            {index < 2 && <path className={d.accent} d={tick} transform={`translate(425 ${y})`} />}
            <path className={index < 2 ? d.faint : d.line} d={`M446 ${y}H${[528, 512, 534][index]}`} />
          </g>
        ))}
        <rect className={a.solid} x="416" y="424" width="122" height="38" rx="19" />
        <text className={a.solidText} x="477" y="448" textAnchor="middle">Mark done</text>
      </svg>
    </DrawOnEnter>
  );
}

/* Four layers of one system, drawn flat and projected onto stacked plates. */
export function LayersArt({ plateClass }: { plateClass: (index: number) => string }) {
  const plates = [
    <g key="work">
      <rect className={d.line} x="22" y="22" width="156" height="156" rx="6" />
      <path className={d.line} d="M22 48H178M66 48V178" />
      <path className={d.faint} d="M32 66H54M32 82H54M32 98H54" />
      <rect className={d.accent} x="80" y="62" width="38" height="44" rx="4" />
      <rect className={d.faint} x="128" y="62" width="38" height="44" rx="4" />
      <rect className={d.faint} x="80" y="118" width="86" height="44" rx="4" />
    </g>,
    <g key="access">
      <rect className={d.line} x="34" y="96" width="60" height="88" rx="8" />
      <path className={d.accent} d="M48 116H80" />
      <path className={d.faint} d="M48 132H80M48 146H68" />
      <rect className={d.line} x="112" y="96" width="72" height="88" rx="6" />
      <circle className={d.line} cx="130" cy="118" r="8" />
      <path className={d.faint} d="M146 118H172M124 142H172M124 158H156" />
    </g>,
    <g key="reports">
      <path className={d.line} d="M190 184H52" />
      <path className={d.line} d="M64 184V150H84V184M96 184V128H116V184M128 184V140H148V184" />
      <path className={a.wash} d="M160 184V84H180V184" />
    </g>,
    <g key="foundation">
      <ellipse className={d.line} cx="138" cy="138" rx="36" ry="36" />
      <ellipse className={d.accent} cx="138" cy="138" rx="17" ry="17" />
      <path className={d.line} d="M138 174V200M174 138H200M112 164L78 190M164 112L190 78" />
    </g>,
  ];

  return (
    <DrawOnEnter>
      <svg className={a.art} viewBox="0 0 470 440" fill="none" strokeLinecap="round" strokeLinejoin="round" role="img"
        aria-label="Illustration: four connected layers. Team workspace, client access, reporting, and shared data with integrations.">
        {plates.map((content, index) => ({ content, index })).reverse().map(({ content, index }) => {
          const top = 8 + index * 96;
          return (
            <g key={index} className={plateClass(index)}>
              {index < 3 && <path className={d.seam} d={`M54 ${top + 68}V${top + 156}M454 ${top + 68}V${top + 156}`} />}
              <path className={`${d.shape} ${a.plate}`} d={`M54 ${top + 60}V${top + 68}L254 ${top + 128}L454 ${top + 68}V${top + 60}L254 ${top + 120}Z`} />
              <g transform={`matrix(1 .3 -1 .3 254 ${top})`}>
                <rect className={`${d.shape} ${a.plate}`} width="200" height="200" rx="4" />
                {content}
              </g>
              <text className={a.strong} x="14" y={top + 66}>{index + 1}</text>
            </g>
          );
        })}
      </svg>
    </DrawOnEnter>
  );
}
