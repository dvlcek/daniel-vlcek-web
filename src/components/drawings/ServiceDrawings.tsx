import { useId } from "react";
import type { ServiceSlug } from "@/content/services";
import { check, Drawing, envelope } from "./Drawing";
import styles from "./drawings.module.css";

/* The homepage shows these three problems broken. Here the same objects are repaired. */

/* The split customer record, back in one piece. */
function OneRecord() {
  const id = useId();
  const pieces = [
    { area: "M60 20H150L130 170H60Z", className: styles.joinLeft },
    { area: "M150 20H235L215 170H130Z", className: styles.joinMiddle },
    { area: "M235 20H300V170H215Z", className: styles.joinRight },
  ];

  return (
    <Drawing>
      {pieces.map(({ area, className }, index) => (
        <g key={area} className={className}>
          <clipPath id={`${id}-${index}`}><path d={area} /></clipPath>
          <g clipPath={`url(#${id}-${index})`}>
            <rect className={styles.shape} x="70" y="30" width="220" height="130" rx="10" />
            <circle className={styles.line} cx="106" cy="62" r="14" />
            <path className={styles.line} d="M134 56H262M134 70H206" />
            <path className={styles.faint} d="M70 92H290M90 110H270M90 126H244M90 142H240" />
          </g>
        </g>
      ))}
      <path className={styles.seam} d="M148.7 30L131.3 160M233.7 30L216.3 160" />
      <g transform="translate(290 156)">
        <circle className={`${styles.shape} ${styles.accent}`} r="18" />
        <path className={styles.accent} d={check} />
      </g>
    </Drawing>
  );
}

/* Entered once on the first page; the other three fill themselves in. */
function EnteredOnce() {
  return (
    <Drawing>
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M52 74V44Q52 34 62 34H297Q307 34 307 44V72" />
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M137 34V72" />
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M222 34V72" />
      <path className={styles.accent} d="M131 66L137 73L143 66M216 66L222 73L228 66M301 66L307 73L313 66" />
      {[22, 107, 192, 277].map((x, index) => (
        <g key={x} transform={`translate(${x} 80)`}>
          <path className={styles.shape} d="M6 0H44L61 17V76Q61 82 55 82H6Q0 82 0 76V6Q0 0 6 0Z" />
          <path className={styles.line} d="M44 0V17H61M12 32H49" />
          <path className={styles.faint} d="M12 46H49M12 58H28" />
          {index === 0
            ? <path className={styles.accent} d="M12 70H34M38 64V76" />
            : <path className={styles.line} d={check} transform="translate(42 66) scale(.7)" />}
        </g>
      ))}
    </Drawing>
  );
}

/* The enquiry leaves the website and reaches someone. */
function DeliveredEnquiry() {
  return (
    <Drawing>
      <rect className={styles.shape} x="14" y="26" width="176" height="134" rx="10" />
      <path className={styles.line} d="M14 48H190M32 72H122M32 86H98" />
      <path className={styles.faint} d="M28 37H29M38 37H39M48 37H49M32 102H112" />
      <rect className={styles.faint} x="134" y="66" width="40" height="46" rx="5" />
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M98 132H308" />
      <rect className={`${styles.shape} ${styles.accent}`} x="32" y="121" width="66" height="22" rx="11" />
      <path className={styles.shape} d={envelope} transform="translate(216 111)" />
      <g transform="translate(326 132)">
        <circle className={styles.shape} r="20" />
        <path className={styles.line} d={check} />
      </g>
    </Drawing>
  );
}

const serviceDrawings = {
  "custom-software": OneRecord,
  "automation-ai": EnteredOnce,
  "web-development": DeliveredEnquiry,
} satisfies Record<ServiceSlug, () => React.ReactNode>;

export function ServiceDrawing({ service }: { service: ServiceSlug }) {
  const Artwork = serviceDrawings[service];
  return <Artwork />;
}

/* One enquiry in four frames. The orange line runs from edge to edge, so the frames join up. */
const enquiryFrame = "0 0 288 130";

export function EnquiryForm() {
  return (
    <Drawing viewBox={enquiryFrame}>
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M196 65H288" />
      <rect className={styles.shape} x="92" y="16" width="104" height="98" rx="8" />
      <path className={styles.line} d="M92 34H196" />
      <path className={styles.faint} d="M102 25H103M110 25H111" />
      <rect className={styles.faint} x="106" y="46" width="76" height="13" rx="3" />
      <rect className={styles.faint} x="106" y="66" width="76" height="13" rx="3" />
      <rect className={styles.accent} x="106" y="88" width="40" height="14" rx="7" />
    </Drawing>
  );
}

export function EnquiryRecord() {
  return (
    <Drawing viewBox={enquiryFrame}>
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M0 65H288" />
      <rect className={styles.shape} x="80" y="20" width="128" height="90" rx="8" />
      <circle className={styles.line} cx="103" cy="43" r="10" />
      <path className={styles.line} d="M122 39H190M122 49H162" />
      <path className={styles.faint} d="M80 65H208M95 79H193" />
      <path className={styles.accent} d="M95 94H164" />
    </Drawing>
  );
}

export function EnquiryTask() {
  return (
    <Drawing viewBox={enquiryFrame}>
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M0 65H288" />
      <rect className={styles.shape} x="84" y="28" width="120" height="76" rx="8" />
      <rect className={styles.accent} x="98" y="45" width="16" height="16" rx="4" />
      <path className={styles.line} d="M126 53H178" />
      <path className={styles.faint} d="M98 75H188M98 88H150" />
      <g transform="translate(204 30)">
        <circle className={styles.shape} r="16" />
        <circle className={styles.line} cy="-4" r="4.5" />
        <path className={styles.line} d="M-8.5 9Q0 -1 8.5 9" />
      </g>
    </Drawing>
  );
}

export function EnquiryReply() {
  return (
    <Drawing viewBox={enquiryFrame}>
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M0 65H104" />
      <path className={styles.shape} d={envelope} transform="translate(104 37) scale(1.33)" vectorEffect="non-scaling-stroke" />
      <g transform="translate(184 92)">
        <circle className={`${styles.shape} ${styles.accent}`} r="15" />
        <path className={styles.accent} d={check} transform="scale(.75)" />
      </g>
    </Drawing>
  );
}

/* You bring the tangle; the answer is one clear line. */
export function FirstCall() {
  return (
    <Drawing>
      <path className={styles.shape} d="M36 30H158Q168 30 168 40V114Q168 124 158 124H74L52 146V124H36Q26 124 26 114V40Q26 30 36 30Z" />
      <path className={styles.line} d="M48 82C62 44 92 112 80 96S54 56 94 62 132 110 112 98 86 62 146 74" />
      <path className={styles.shape} d="M202 56H324Q334 56 334 66V108Q334 118 324 118H308V138L286 118H202Q192 118 192 108V66Q192 56 202 56Z" />
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M212 87H314" />
    </Drawing>
  );
}

/* Scope and price on paper, waiting for your signature. */
export function WrittenPlan() {
  return (
    <Drawing>
      <path className={styles.shape} d="M126 14H214L242 42V166Q242 176 232 176H126Q116 176 116 166V24Q116 14 126 14Z" />
      <path className={styles.line} d="M214 14V42H242M134 44H190" />
      <path className={styles.faint} d="M134 64H222M134 78H222M134 92H196M134 114H176M134 156H222" />
      <path className={styles.line} d="M200 114H222" />
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M138 146C146 126 154 160 162 142S176 134 180 144 194 148 206 136" />
      <path className={styles.shape} d="M209 133L214 119L262 71L271 80L223 128ZM214 119L223 128" />
    </Drawing>
  );
}

/* The last block goes in while you watch. */
export function EarlyVersion() {
  return (
    <Drawing>
      <rect className={styles.shape} x="56" y="20" width="248" height="150" rx="10" />
      <path className={styles.line} d="M56 44H304M74 32H104" />
      <rect className={styles.line} x="74" y="60" width="96" height="42" rx="5" />
      <rect className={styles.line} x="74" y="114" width="96" height="40" rx="5" />
      <path className={styles.faint} d="M86 76H140M86 88H118M86 130H146M86 142H126" />
      <rect className={styles.slot} x="186" y="60" width="100" height="94" rx="5" />
      <g className={styles.land}>
        <g transform="translate(200 48) rotate(5 50 40)">
          <rect className={`${styles.shape} ${styles.accent}`} width="100" height="80" rx="5" />
          <path className={styles.accent} d="M14 20H70M14 34H48M14 62L34 48L52 56L84 38" />
        </g>
      </g>
    </Drawing>
  );
}
