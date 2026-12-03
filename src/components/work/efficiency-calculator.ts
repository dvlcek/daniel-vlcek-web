export const efficiencyFields = [
  { key: "employees", label: "Team size", hint: "Count the employees who do this work.", unit: "employees", min: 1, max: 100 },
  { key: "dailyMinutes", label: "Time reclaimed per person per day", hint: "Estimate the minutes each person could get back on a typical working day.", unit: "min", min: 5, max: 180 },
  { key: "hourlyCost", label: "Hourly employment cost", hint: "Use the cost to your business, in euros per hour.", unit: "€", min: 15, max: 100 },
  { key: "workingDays", label: "Working days per year", hint: "Use the annual number of working days for this estimate.", unit: "days", min: 180, max: 260 },
] as const;

export type EfficiencyField = (typeof efficiencyFields)[number];
export type EfficiencyInputs = Record<EfficiencyField["key"], number>;

export const defaultEfficiencyInputs: EfficiencyInputs = {
  employees: 5,
  dailyMinutes: 30,
  hourlyCost: 35,
  workingDays: 220,
};

export function boundedInput(raw: string, field: EfficiencyField): number | undefined {
  const value = Number(raw);
  if (!raw.trim() || !Number.isFinite(value)) return undefined;
  return Math.min(field.max, Math.max(field.min, Math.round(value)));
}

export function calculateEfficiency({ employees, dailyMinutes, hourlyCost, workingDays }: EfficiencyInputs) {
  const annualHours = employees * dailyMinutes * workingDays / 60;
  const annualValue = annualHours * hourlyCost;

  return {
    annualHours,
    annualValue,
    monthlyValue: annualValue / 12,
    equivalentWorkdays: annualHours / 8,
  };
}
