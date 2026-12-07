import plotPrograms from "@/data/plot-programs.json";

/** Researched community-garden plot programs, synced from the app repo (scripts/sync-plot-programs.mjs). */
export type PlotProgram = {
  id: string;
  name: string;
  operator: string | null;
  coverage: string | null;
  programUrl: string | null;
  applyUrl: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  waitlist: "yes" | "no" | "varies" | null;
  waitlistNote: string | null;
  registrationNote: string | null;
  registrationOpensMonth: number | null;
  registrationClosesMonth: number | null;
  feeNote: string | null;
  plotSizeNote: string | null;
  seasonNote: string | null;
  eligibilityNote: string | null;
  gardenCount: number | null;
  sources: { url: string; title: string }[];
};

export type PlotGardenStatus = {
  name: string;
  status: "open" | "waitlist" | "full";
  note: string | null;
  address: string | null;
  sourceUrl: string;
};

export type MetroPlotInfo = {
  researchedAt: string | null;
  summary: string | null;
  programs: PlotProgram[];
  gardens: PlotGardenStatus[];
};

const data = plotPrograms as unknown as Record<string, MetroPlotInfo>;

export function getMetroPlotInfo(slug: string): MetroPlotInfo | null {
  const info = data[slug];
  if (!info || (info.programs.length === 0 && !info.summary)) return null;
  return info;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function monthName(m: number | null): string | null {
  return m && m >= 1 && m <= 12 ? MONTHS[m - 1] : null;
}

/** "January to March", or "opens in January" when only the start is known. */
export function registrationWindow(p: PlotProgram): string | null {
  const open = monthName(p.registrationOpensMonth);
  const close = monthName(p.registrationClosesMonth);
  if (!open) return null;
  if (!close || close === open) return `opens in ${open}`;
  return `${open} to ${close}`;
}

export function waitlistLabel(p: PlotProgram): string | null {
  switch (p.waitlist) {
    case "yes":
      return "Yes, there is a waitlist";
    case "no":
      return "No waitlist";
    case "varies":
      return "Varies by garden";
    default:
      return null;
  }
}

export function formatResearchDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** Question/answer pairs for FAQ structured data and the visible FAQ, from real research only. */
export function plotFaqs(cityLabel: string, info: MetroPlotInfo, isCanada: boolean) {
  const p = info.programs[0];
  if (!p) return [];
  const plot = isCanada ? "community garden or allotment plot" : "community garden plot";
  const faqs: { q: string; a: string }[] = [];
  const wl = waitlistLabel(p);
  if (wl) {
    faqs.push({
      q: `Is there a waitlist for a ${plot} in ${cityLabel}?`,
      a: [wl + ".", p.waitlistNote].filter(Boolean).join(" ") + ` (${p.name})`,
    });
  }
  const win = registrationWindow(p);
  if (win || p.registrationNote) {
    faqs.push({
      q: `When does community garden registration open in ${cityLabel}?`,
      a: [win ? `Registration ${win}.` : null, p.registrationNote].filter(Boolean).join(" ") + ` (${p.name})`,
    });
  }
  if (p.feeNote) {
    faqs.push({ q: `How much does a ${plot} cost in ${cityLabel}?`, a: `${p.feeNote} (${p.name})` });
  }
  if (p.applyUrl || p.programUrl) {
    faqs.push({
      q: `How do I apply for a ${plot} in ${cityLabel}?`,
      a: `Apply through ${p.name}${p.operator ? `, run by ${p.operator}` : ""}: ${p.applyUrl ?? p.programUrl}`,
    });
  }
  return faqs;
}
