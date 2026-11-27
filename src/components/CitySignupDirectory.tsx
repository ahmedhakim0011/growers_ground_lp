import Link from "next/link";
import cityLocal from "@/data/city-local.json";
import { getAllMetros, isMetroIndexable, type MetroSummary } from "@/lib/metros";

type Local = { heading: string; paragraphs: string[]; links: { label: string; href: string }[] };

const locals = cityLocal as Record<string, Local>;

// Sentences worth surfacing on a sign-up page: timing, fees, waitlists, how to apply.
const SIGNUP_SIGNAL =
  /\b(January|February|March|April|May|June|winter|spring|waitlist|wait list|waiting list|lottery|deadline|registration|register|renew|apply|application|fee|fees|free|\$\d)/i;

/** Up to two sentences from the researched city notes that say something about signing up. */
export function signupSentences(local: Local, max = 2): string[] {
  const sentences = local.paragraphs
    .join(" ")
    .split(/(?<=[.!?])\s+(?=[A-Z"“])/)
    .map((s) => s.trim())
    .filter(Boolean);
  const picked: number[] = [];
  sentences.forEach((s, i) => {
    if (picked.length >= max || !SIGNUP_SIGNAL.test(s)) return;
    // "It lets residents…" needs the sentence before it to make sense on its own.
    if (i > 0 && /^(It|Its|This|These|They|That|There|Those)\b/.test(s) && !picked.includes(i - 1)) picked.push(i - 1);
    picked.push(i);
  });
  // No sign-up wording: fall back to the notes' opening, which names the program and how it works.
  return picked.length ? picked.sort((a, b) => a - b).map((i) => sentences[i]) : sentences.slice(0, max);
}

type Entry = { metro: MetroSummary; local: Local; sentences: string[] };

function entriesFor(country?: "US" | "CA"): Entry[] {
  return getAllMetros()
    .filter((m) => locals[m.slug] && (!country || m.countryCode === country))
    .map((metro) => ({ metro, local: locals[metro.slug], sentences: signupSentences(locals[metro.slug]) }))
    .sort((a, b) => a.metro.cityLabel.localeCompare(b.metro.cityLabel, undefined, { sensitivity: "base" }));
}

function CityEntry({ metro, local, sentences }: Entry) {
  const official = local.links[0];
  return (
    <div className="signup-directory-item" id={`city-${metro.slug}`}>
      <h3>{metro.cityLabel}</h3>
      {sentences.map((s) => (
        <p key={s}>{s}</p>
      ))}
      <p className="signup-directory-links">
        {official ? (
          <a href={official.href} target="_blank" rel="noopener noreferrer">
            {official.label} ↗
          </a>
        ) : null}
        {isMetroIndexable(metro) ? (
          <>
            {official ? " · " : null}
            <Link href={`/cities/${metro.slug}`}>
              {metro.gardenCount} gardens on the {metro.cityLabel} map →
            </Link>
          </>
        ) : null}
      </p>
    </div>
  );
}

export function CitySignupDirectory({
  country,
  title,
  intro,
}: {
  country?: "US" | "CA";
  title: string;
  intro: string;
}) {
  const groups: { label: string; entries: Entry[] }[] = country
    ? [{ label: "", entries: entriesFor(country) }]
    : [
        { label: "United States", entries: entriesFor("US") },
        { label: "Canada", entries: entriesFor("CA") },
      ];

  return (
    <section className="guide-article-section signup-directory" id="cities">
      <h2>{title}</h2>
      <p>{intro}</p>
      <nav className="signup-directory-jump" aria-label="Jump to a city">
        {groups.flatMap((g) => g.entries).map((e) => (
          <a key={e.metro.slug} href={`#city-${e.metro.slug}`}>
            {e.metro.cityLabel}
          </a>
        ))}
      </nav>
      {groups.map((g) => (
        <div key={g.label || "all"} className="signup-directory-group">
          {g.label ? <h3 className="signup-directory-country">{g.label}</h3> : null}
          {g.entries.map((e) => (
            <CityEntry key={e.metro.slug} {...e} />
          ))}
        </div>
      ))}
      <p className="city-page-map-note">
        Details come from each program&apos;s own page, last checked fall 2026, and can change. Always confirm on the
        official page before you plan your season.
      </p>
    </section>
  );
}
