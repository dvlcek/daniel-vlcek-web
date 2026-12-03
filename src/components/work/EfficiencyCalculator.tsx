"use client";

import { useId, useState, type CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { boundedInput, calculateEfficiency, defaultEfficiencyInputs, efficiencyFields, type EfficiencyField } from "./efficiency-calculator";
import styles from "./EfficiencyCalculator.module.css";

const numbers = new Intl.NumberFormat("en-IE", { maximumFractionDigits: 1 });
const euros = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

function Field({ field, value, onValue }: { field: EfficiencyField; value: number; onValue: (value: number) => void }) {
  const sliderId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const position = (value - field.min) / (field.max - field.min) * 100;

  return <div className={styles.field}>
    <div className={styles.fieldHead}>
      <label htmlFor={sliderId}>{field.label}</label>
      <div className={styles.numberField}>
        <input
          type="number"
          inputMode="numeric"
          min={field.min}
          max={field.max}
          step={1}
          value={draft ?? value}
          aria-label={`Edit ${field.label.toLowerCase()}`}
          aria-describedby={`${sliderId}-hint`}
          onChange={event => {
            const raw = event.currentTarget.value;
            setDraft(raw);
            const next = boundedInput(raw, field);
            if (next !== undefined) onValue(next);
          }}
          onBlur={() => setDraft(null)}
          onKeyDown={event => { if (event.key === "Enter") setDraft(null); }}
        />
        <span aria-hidden="true">{field.unit}</span>
      </div>
    </div>
    <input
      id={sliderId}
      type="range"
      min={field.min}
      max={field.max}
      step={1}
      value={value}
      aria-valuetext={field.key === "hourlyCost" ? euros.format(value) : `${value} ${field.unit}`}
      aria-describedby={`${sliderId}-hint`}
      style={{ "--range-position": `${position}%` } as CSSProperties}
      onChange={event => {
        setDraft(null);
        onValue(event.currentTarget.valueAsNumber);
      }}
    />
    <p id={`${sliderId}-hint`} className={styles.hint}>{field.hint}</p>
  </div>;
}

export function EfficiencyCalculator() {
  const [values, setValues] = useState(defaultEfficiencyInputs);
  const result = calculateEfficiency(values);
  const results = [
    { label: "Annual hours reclaimed", value: numbers.format(result.annualHours) },
    { label: "Annual capacity value", value: euros.format(result.annualValue) },
    { label: "Monthly capacity value", value: euros.format(result.monthlyValue) },
    { label: "Equivalent eight-hour workdays", value: numbers.format(result.equivalentWorkdays) },
  ];

  return <section id="efficiency-calculator" aria-labelledby="efficiency-calculator-heading" className={styles.section}>
    <Container>
      <div className={styles.intro}>
        <h2 id="efficiency-calculator-heading" className="section-heading">What is manual work costing your business?</h2>
        <p className="section-copy intro-gap">Start with one repeatable workflow, such as entering the same enquiry into two tools. Adjust the example inputs to estimate how much team time you could get back.</p>
      </div>
      <div className={styles.layout}>
        <fieldset className={styles.fields}>
          <legend className="sr-only">Efficiency assumptions</legend>
          {efficiencyFields.map(field => <Field key={field.key} field={field} value={values[field.key]} onValue={value => {
            setValues(current => ({ ...current, [field.key]: value }));
          }} />)}
        </fieldset>
        <div className={styles.results}>
          <h3>Estimated capacity</h3>
          <dl aria-live="polite" aria-atomic="true">
            {results.map(({ label, value }) => <div key={label} className={styles.metric}>
              <dt>{label}</dt>
              <dd><span key={value}>{value}</span></dd>
            </div>)}
          </dl>
          <p>Capacity value is the estimated hours multiplied by your hourly employment cost. The monthly figure averages that value over 12 months.</p>
          <p>Illustrative estimate based on your inputs. Actual results depend on business processes and implementation. Reclaimed operational capacity does not necessarily represent direct financial savings.</p>
        </div>
      </div>
    </Container>
  </section>;
}
