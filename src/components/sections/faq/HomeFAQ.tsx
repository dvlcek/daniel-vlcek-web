import { Container } from "@/components/ui/Container";
import styles from "./HomeFAQ.module.css";

const questions = [
  {
    question: "What kind of businesses do you work with?",
    answer:
      "I work with founders and established teams that need a website, custom software or a better way to handle everyday work.",
  },
  {
    question: "What happens on the first call?",
    answer:
      "We'll spend about 30 minutes talking about what you need and whether I can help. The call is free, and there's no obligation to go ahead.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the scope. Before we start, I'll send a proposal with the price, what I'll deliver and the payment terms.",
  },
  {
    question: "How long does a project usually take?",
    answer:
      "A small website may take a few weeks. A more complex software project can take several months. We'll agree on a timeline and milestones before work starts.",
  },
  {
    question: "Can you work with our existing tools and systems?",
    answer:
      "Yes. I'll review what you already use and recommend which tools to keep, connect or replace.",
  },
  {
    question: "Do we own the software you build?",
    answer:
      "Before work starts, our agreement spells out who owns the software, who can access the source code and which third-party licenses apply.",
  },
  {
    question: "What happens after launch?",
    answer:
      "If you need maintenance, monitoring or further development, we can agree on that separately.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. I'm based in Vienna, Austria, and can work remotely with teams in other countries.",
  },
  {
    question: "Can we start small and expand later?",
    answer:
      "Yes. We can agree on what you need first and add more features when you're ready.",
  },
  {
    question: "Can you improve an existing website or application?",
    answer:
      "Yes. I'll review what you have, keep what works and recommend where a focused update would help.",
  },
] as const;

export function HomeFAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={styles.section}
    >
      <Container className={styles.container}>
        <div className={styles.layout}>
          <h2
            id="faq-heading"
            className={`section-heading ${styles.heading}`}
          >
            Frequently asked questions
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
