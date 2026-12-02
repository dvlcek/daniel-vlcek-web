import { Container } from "@/components/ui/Container";
import { BusinessValueVisual } from "./BusinessValueVisual";
import styles from "./BusinessValue.module.css";

const points = [
  {
    id: "enquiries",
    title: "More business.",
    description: "Reply faster. Turn more enquiries into customers.",
    graphic: (
      <>
        <rect className={styles.surface} x="8" y="23" width="58" height="38" rx="7" />
        <path d="m10 27 25 17a3.5 3.5 0 0 0 4 0l25-17" />
        <path className={styles.track} d="M66 42h46" strokeDasharray="3 5" />
        <path className={styles.trace} pathLength="1" d="M72 42h34" />
        <circle className={styles.accentFill} cx="89" cy="42" r="3" />
        <rect className={styles.surface} x="112" y="12" width="128" height="60" rx="8" />
        <circle className={styles.accentFill} cx="129" cy="29" r="3" />
        <text className={styles.visualLabel} x="141" y="33">New enquiry</text>
        <path className={styles.uiLine} d="M127 45h60m-60 10h43" />
        <path className={styles.finish} d="m212 53 5 5 10-10" />
      </>
    ),
  },
  {
    id: "operations",
    title: "Full control.",
    description: "See customers, bookings, tasks and data in one place.",
    graphic: (
      <>
        <rect className={styles.surface} x="8" y="8" width="232" height="68" rx="8" />
        <rect className={styles.rail} x="18" y="17" width="43" height="50" rx="5" />
        <path className={styles.trace} pathLength="1" d="M28 27h23" strokeWidth="3" />
        <path className={styles.uiLine} d="M28 42h23m-23 15h18M75 34h145M75 51h145" />
        <text className={styles.visualLabel} x="75" y="28">Customers</text>
        <text className={styles.visualLabel} x="75" y="45">Bookings</text>
        <text className={styles.visualLabel} x="75" y="62">Operations</text>
        <g className={styles.accentFill}>
          <circle cx="222" cy="24" r="3" />
          <circle cx="222" cy="41" r="3" />
          <circle cx="222" cy="58" r="3" />
        </g>
      </>
    ),
  },
  {
    id: "manual-work",
    title: "Less manual work.",
    description: "Automate routine tasks. Give your team time back.",
    note: "Illustrative example based on saving five hours of manual work per week over 52 weeks. Actual results vary.",
  },
] as const;

export function BusinessValue() {
  return (
    <section id="business-value" aria-labelledby="business-value-heading" className={styles.section}>
      <Container className={styles.container}>
        <header data-marketing-reveal="value">
          <h2 id="business-value-heading" className={styles.heading}>
            Grow your business. <span>Not your workload.</span>
          </h2>
        </header>
        <ul className={styles.points} role="list">
          {points.map((point, index) => (
            <li key={point.id} className={styles.panel} data-marketing-reveal="value" data-marketing-reveal-delay={index * 90}>
              <BusinessValueVisual>
                {"graphic" in point ? (
                  <svg aria-hidden="true" viewBox="0 0 248 84" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {point.graphic}
                  </svg>
                ) : (
                  <div className={styles.savings}>
                    <svg aria-hidden="true" viewBox="0 0 248 84" fill="none" stroke="currentColor" strokeLinecap="round">
                      <path className={styles.track} d="M128 73h112" strokeWidth="1" />
                      <path className={styles.bars} d="M138 65V55m17 10V47m17 18V39m17 26V31" strokeWidth="7" />
                      <path className={styles.finish} d="M206 65V23" strokeWidth="7" />
                      <path className={styles.trace} pathLength="1" d="M223 65V15" strokeWidth="7" />
                    </svg>
                    <p className={styles.metric}>260h <span>/ year</span></p>
                  </div>
                )}
              </BusinessValueVisual>
              <h3 className={styles.title}>{point.title}</h3>
              <p className={styles.description}>{point.description}</p>
              {"note" in point && <p className={styles.note}>{point.note}</p>}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
