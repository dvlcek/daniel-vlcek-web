import { Container } from "@/components/ui/Container";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import patternStyles from "@/components/pages/IntelligentSystemsPattern.module.css";
import styles from "./HomeFAQ.module.css";

const questions = [
  {
    question: "Can we talk if I’m unsure what we need?",
    answer:
      "Of course. Describe where work gets stuck, and we’ll find out what to look at first.",
  },
  {
    question: "What happens on the first call?",
    answer:
      "About 30 minutes on your goals, how things work today and what could help. It’s free, with no obligation.",
  },
  {
    question: "Can you build a new system from scratch?",
    answer:
      "Yes. We start with the features your team needs first and expand when you’re ready.",
  },
  {
    question: "Can you improve the systems we already use?",
    answer:
      "Often that’s the better option. A review of how your team uses them shows what to keep, connect or replace.",
  },
  {
    question: "Can you connect our website, software and automation?",
    answer:
      "Usually, yes. We check what your tools support before agreeing on the scope.",
  },
  {
    question: "How do you decide project scope and price?",
    answer:
      "You get a written proposal with the scope, price, timeline and payment terms before any work starts.",
  },
  {
    question: "How long does a project usually take?",
    answer:
      "A small website may take a few weeks, a larger software project several months. Milestones are part of the proposal.",
  },
  {
    question: "Do we own the software you build?",
    answer:
      "The agreement spells out who owns the software, who can access the source code and which third-party licences apply.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Support, monitoring and improvements can continue under a separate agreement, if you want them.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. The base is Vienna, Austria, and projects can run remotely with teams in other countries.",
  },
] as const;

export function HomeFAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={`${styles.section} ${patternStyles.surface}`}
    >
      <IntelligentSystemsPattern placement="faqLeft" />
      <IntelligentSystemsPattern placement="faqRight" />
      <Container className={styles.container}>
        <div className={styles.layout}>
          <h2
            id="faq-heading"
            className={`section-heading ${styles.heading}`}
          >
            Questions before we start
          </h2>

          <div className={styles.accordion}>
            {questions.map(({ question, answer }) => (
              <details
                key={question}
                name="homepage-faq"
                className={styles.item}
              >
                <summary className={styles.summary}>
                  <span className={styles.question}>
                    {question}
                  </span>

                  <span className={styles.icon} aria-hidden="true" />
                </summary>

                <div className={styles.answer}>
                  <p>{answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
