#!/usr/bin/env node
/**
 * Copies the researched plot programs from the app repo into the website:
 *   ../growers_gound_app/supabase/data/garden_programs/<metro>.json  ->  src/data/plot-programs.json
 * The output is committed, because Vercel builds this folder alone. When the source folder is
 * missing (as on Vercel) this script leaves the committed file untouched.
 * Run: node scripts/sync-plot-programs.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lpRoot = path.resolve(__dirname, "..");
const srcDir = path.resolve(lpRoot, "../growers_gound_app/supabase/data/garden_programs");
const outFile = path.join(lpRoot, "src/data/plot-programs.json");

if (!fs.existsSync(srcDir)) {
  console.log(`sync-plot-programs: ${srcDir} not found, keeping ${path.relative(lpRoot, outFile)}`);
  process.exit(0);
}

const isUrl = (v) => typeof v === "string" && /^https?:\/\//.test(v);
const month = (v) => (Number.isInteger(v) && v >= 1 && v <= 12 ? v : null);
const pick = (v) => (typeof v === "string" && v.trim() ? v.trim() : null);

const out = {};
for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith(".json")).sort()) {
  const d = JSON.parse(fs.readFileSync(path.join(srcDir, file), "utf8"));
  if (!d.metro_slug) continue;
  const programs = (d.programs ?? [])
    .map((p) => ({
      id: p.id,
      name: pick(p.name),
      operator: pick(p.operator),
      coverage: pick(p.coverage),
      programUrl: isUrl(p.program_url) ? p.program_url : null,
      applyUrl: isUrl(p.apply_url) ? p.apply_url : null,
      contactEmail: pick(p.contact_email),
      contactPhone: pick(p.contact_phone),
      waitlist: ["yes", "no", "varies"].includes(p.waitlist) ? p.waitlist : null,
      waitlistNote: pick(p.waitlist_note),
      registrationNote: pick(p.registration_note),
      registrationOpensMonth: month(p.registration_opens_month),
      registrationClosesMonth: month(p.registration_closes_month),
      feeNote: pick(p.fee_note),
      plotSizeNote: pick(p.plot_size_note),
      seasonNote: pick(p.season_note),
      eligibilityNote: pick(p.eligibility_note),
      gardenCount: Number.isInteger(p.garden_count) ? p.garden_count : null,
      sources: (p.sources ?? []).filter((s) => isUrl(s.url)).map((s) => ({ url: s.url, title: pick(s.title) ?? s.url })),
    }))
    .filter((p) => p.id && p.name && p.sources.length > 0);
  const gardens = (d.gardens ?? [])
    .filter((g) => pick(g.name) && ["open", "waitlist", "full"].includes(g.status) && isUrl(g.source_url))
    .map((g) => ({
      name: g.name.trim(),
      status: g.status,
      note: pick(g.status_note),
      address: pick(g.address),
      sourceUrl: g.source_url,
    }));
  if (programs.length === 0 && !pick(d.summary)) continue;
  out[d.metro_slug] = {
    researchedAt: d.researched_at ?? null,
    summary: pick(d.summary),
    programs,
    gardens,
  };
}

fs.writeFileSync(outFile, JSON.stringify(out, null, 2) + "\n");
console.log(`sync-plot-programs: ${Object.keys(out).length} metros -> ${path.relative(lpRoot, outFile)}`);
