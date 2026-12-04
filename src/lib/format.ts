// Indian number formatting: lakh and crore, the way planners actually talk.
export function inr(n: number): string {
  const v = Math.round(n);
  return "₹" + v.toLocaleString("en-IN");
}

export function inrShort(n: number): string {
  const v = Math.round(n);
  if (v >= 1_00_00_000) {
    const cr = v / 1_00_00_000;
    return `₹${trim(cr)} Cr`;
  }
  if (v >= 1_00_000) {
    const l = v / 1_00_000;
    return `₹${trim(l)} L`;
  }
  if (v >= 1000) {
    return `₹${trim(v / 1000)}k`;
  }
  return `₹${v}`;
}

function trim(x: number): string {
  if (x >= 100) return Math.round(x).toString();
  if (x >= 10) return (Math.round(x * 10) / 10).toString();
  return (Math.round(x * 100) / 100).toString();
}

export function rangeShort(lo: number, hi: number): string {
  return `${inrShort(lo)} to ${inrShort(hi)}`;
}

// Round a budget figure to a sensible planning precision.
export function roundBudget(n: number): number {
  if (n >= 1_00_00_000) return Math.round(n / 5_00_000) * 5_00_000;
  if (n >= 10_00_000) return Math.round(n / 50_000) * 50_000;
  if (n >= 1_00_000) return Math.round(n / 5_000) * 5_000;
  return Math.round(n / 500) * 500;
}
