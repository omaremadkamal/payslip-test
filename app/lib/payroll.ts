/**
 * Egyptian payroll rules used by the sandbox calculator and draft payroll runs.
 * Review this block every January: the insurable wage limits change each year.
 *
 * Simplifications to confirm with an accountant before paying anyone from this:
 * - lower tax brackets are not withdrawn for very high incomes
 * - the Martyrs Fund and other small deductions are not included
 * - the EGP 500 employer medical cost is the sample figure from the design
 */
export const PAYROLL_RULES = {
  year: 2026,
  employeeInsuranceRate: 0.11,
  companyInsuranceRate: 0.1875,
  minInsurableWage: 2700,
  maxInsurableWage: 16700,
  annualExemption: 20000,
  companyMedical: 500,
  usdRate: 48.2,
  /** Annual taxable income: [upper limit, rate] */
  brackets: [
    [40000, 0],
    [55000, 0.1],
    [70000, 0.15],
    [200000, 0.2],
    [400000, 0.225],
    [1200000, 0.25],
    [Infinity, 0.275],
  ] as [number, number][],
};

export interface PayBreakdown {
  gross: number;
  employeeInsurance: number;
  tax: number;
  net: number;
  companyInsurance: number;
}

export function fromGross(gross: number, insured = true): PayBreakdown {
  const r = PAYROLL_RULES;
  const wage =
    insured && gross > 0
      ? Math.min(Math.max(gross, r.minInsurableWage), r.maxInsurableWage)
      : 0;
  const employeeInsurance = wage * r.employeeInsuranceRate;
  const taxable = Math.max(
    0,
    (gross - employeeInsurance) * 12 - r.annualExemption,
  );
  let annualTax = 0;
  let lower = 0;
  for (const [upper, rate] of r.brackets) {
    if (taxable > lower) annualTax += (Math.min(taxable, upper) - lower) * rate;
    lower = upper;
  }
  const tax = annualTax / 12;
  return {
    gross,
    employeeInsurance,
    tax,
    net: gross - employeeInsurance - tax,
    companyInsurance: wage * r.companyInsuranceRate,
  };
}

/** Finds the gross salary that leaves the requested net amount. */
export function fromNet(net: number, insured = true): PayBreakdown {
  let low = net;
  let high = net * 2 + 5000;
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (fromGross(mid, insured).net < net) low = mid;
    else high = mid;
  }
  return fromGross(high, insured);
}

export function money(value: number, decimals = 0) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
