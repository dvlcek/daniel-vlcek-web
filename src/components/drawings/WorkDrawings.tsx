import { PlatformDrawing } from "@/components/work/PlatformDrawing";
import { check, Drawing, envelope } from "./Drawing";
import styles from "./drawings.module.css";

/* Mini Sklady: the code on the phone opens the unit. */
function StorageAccess() {
  return (
    <Drawing>
      <path className={styles.line} d="M14 168H346" />
      <rect className={styles.shape} x="36" y="22" width="160" height="146" rx="4" />
      <path className={styles.line} d="M50 168V36H182V168M50 82H182" />
      <path className={styles.faint} d="M50 47H182M50 59H182M50 71H182" />
      <path className={styles.line} d="M66 168V130H104V168M104 168V142H140V168M85 130V140M122 142V150" />
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M246 94H182" />
      <rect className={styles.shape} x="246" y="32" width="72" height="124" rx="11" />
      <path className={styles.line} d="M274 42H290M262 66H302" />
      <path className={styles.faint} d="M262 118H302M262 130H286" />
      <g className={styles.dot}><circle cx="264" cy="94" r="3.5" /><circle cx="276" cy="94" r="3.5" /><circle cx="288" cy="94" r="3.5" /><circle cx="300" cy="94" r="3.5" /></g>
    </Drawing>
  );
}

/* Pokračuj Studio: from the microphone to a session request. */
function StudioSession() {
  const levels = [12, 26, 40, 22, 50, 32, 16, 28, 10];
  return (
    <Drawing>
      <rect className={styles.shape} x="50" y="22" width="52" height="90" rx="26" />
      <path className={styles.faint} d="M58 48H94M52 60H100M52 72H100M58 84H94" />
      <path className={styles.line} d="M34 82V88A42 42 0 0 0 118 88V82M76 130V164M50 164H102" />
      {levels.map((height, index) => (
        <path key={index} className={`${styles.accent} ${styles.trace}`} pathLength="1" d={`M${144 + index * 13} ${90 - height}V${90 + height}`} />
      ))}
      <path className={styles.shape} d={envelope} transform="translate(276 69)" />
    </Drawing>
  );
}

/* Lead Intelligence: findings queue up, a person decides. */
function ReviewedLead() {
  return (
    <Drawing>
      <path className={styles.faint} d="M106 43H136Q146 43 146 53V137Q146 147 136 147H106M106 95H166" />
      {[24, 76, 128].map(y => (
        <g key={y} transform={`translate(20 ${y})`}>
          <rect className={styles.shape} width="86" height="38" rx="6" />
          <path className={styles.line} d="M12 14H56" />
          <path className={styles.faint} d="M12 25H40" />
        </g>
      ))}
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M226 95H258" />
      <g transform="translate(196 95)">
        <circle className={`${styles.shape} ${styles.accent}`} r="30" />
        <circle className={styles.accent} cy="-8" r="8" />
        <path className={styles.accent} d="M-15 16Q0 -2 15 16" />
      </g>
      <rect className={styles.shape} x="258" y="66" width="84" height="58" rx="7" />
      <path className={styles.line} d="M272 84H312" />
      <path className={styles.faint} d="M272 96H298M272 108H290" />
      <path className={styles.line} d={check} transform="translate(322 104) scale(.8)" />
    </Drawing>
  );
}

/* VLKO Finance: an accepted quote becomes a paid invoice. */
function QuoteToInvoice() {
  return (
    <Drawing>
      <rect className={styles.shape} x="30" y="24" width="112" height="142" rx="7" />
      <path className={styles.line} d="M46 46H92M46 126H76" />
      <path className={styles.faint} d="M46 66H126M46 80H112M46 94H120M30 110H142" />
      <circle className={`${styles.shape} ${styles.accent}`} cx="142" cy="142" r="18" />
      <path className={styles.accent} d={check} transform="translate(142 142)" />
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M160 95H218M210 87L218 95L210 103" />
      <rect className={styles.shape} x="218" y="24" width="112" height="142" rx="7" />
      <path className={styles.line} d="M234 46H270M234 126H262M290 122H314V146H290ZM298 130H306V138H298Z" />
      <path className={styles.faint} d="M234 66H314M234 80H300M234 94H308M218 110H330" />
    </Drawing>
  );
}

/* Business OS: the owner's workspace and the client's portal share one record. */
function SharedWorkspace() {
  return (
    <Drawing>
      <rect className={styles.shape} x="20" y="20" width="204" height="142" rx="8" />
      <path className={styles.faint} d="M70 20V162M32 62H56M32 76H52M32 90H58M32 104H50" />
      <path className={styles.line} d="M32 40H56M86 42H140" />
      {[66, 94, 122].map((y, index) => (
        <g key={y}>
          <path className={styles.faint} d={`M86 ${y + 18}H208`} />
          <path className={index === 1 ? styles.accent : styles.line} d={`M104 ${y + 4}H${[164, 176, 152][index]}`} />
          <circle className={index === 1 ? styles.accent : styles.line} cx="91" cy={y + 4} r="4" />
        </g>
      ))}
      <path className={`${styles.accent} ${styles.trace}`} pathLength="1" d="M176 98H264" />
      <rect className={styles.shape} x="264" y="44" width="76" height="126" rx="11" />
      <path className={styles.line} d="M292 54H312M278 74H314" />
      <path className={styles.accent} d="M278 98H326" />
      <path className={styles.faint} d="M278 114H318M278 126H306" />
      <path className={styles.line} d="M278 144H326V158H278Z" />
    </Drawing>
  );
}

const workDrawings: Partial<Record<string, () => React.ReactNode>> = {
  "mini-sklady": StorageAccess,
  "pokracuj-studio": StudioSession,
  "vlko-finance": QuoteToInvoice,
  "vlko-business-os": SharedWorkspace,
  "ai-automation-systems": ReviewedLead,
  "intelligent-business-platform": () => <PlatformDrawing />,
};

export function WorkDrawing({ slug }: { slug: string }) {
  const Artwork = workDrawings[slug];
  return Artwork ? <Artwork /> : null;
}
