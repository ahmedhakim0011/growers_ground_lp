import Link from "next/link";
import type { MetroPlotInfo } from "@/lib/plot-programs";
import { formatResearchDate, registrationWindow, waitlistLabel } from "@/lib/plot-programs";

const STATUS_LABEL = { open: "Plots open", waitlist: "Waitlist", full: "Full" } as const;

/** "Plot availability & how to apply": researched, sourced and dated. */
export function PlotProgramsSection({
  cityLabel,
  isCanada,
  info,
  faqs,
}: {
  cityLabel: string;
  isCanada: boolean;
  info: MetroPlotInfo;
  faqs: { q: string; a: string }[];
}) {
  const checked = formatResearchDate(info.researchedAt);
  const kind = isCanada ? "community garden and allotment" : "community garden";

  return (
    <section
      className="container city-plots"
      id="plot-availability"
      aria-labelledby="plot-availability-heading"
      data-reveal
      data-motion-y="36"
    >
      <h2 id="plot-availability-heading">
        {cityLabel} {kind} plots: availability, waitlists &amp; how to apply
      </h2>
      {info.summary ? <p className="city-plots-summary">{info.summary}</p> : null}

      <div className="city-plots-programs">
        {info.programs.map((p) => {
          const win = registrationWindow(p);
          const wl = waitlistLabel(p);
          const apply = p.applyUrl ?? p.programUrl;
          const facts: [string, string | null][] = [
            ["Waitlist", [wl, p.waitlistNote].filter(Boolean).join(". ") || null],
            ["Registration", [win ? `${win[0].toUpperCase()}${win.slice(1)}` : null, p.registrationNote].filter(Boolean).join(". ") || null],
            ["Cost", p.feeNote],
            ["Plot size", p.plotSizeNote],
            ["Season", p.seasonNote],
            ["Who can apply", p.eligibilityNote],
            ["Gardens", p.gardenCount ? `${p.gardenCount} gardens in the program` : null],
          ];
          return (
            <article key={p.id} className="city-plots-card">
              <h3>{p.name}</h3>
              {p.operator || p.coverage ? (
                <p className="city-plots-operator">
                  {[p.operator, p.coverage].filter(Boolean).join(" · ")}
                </p>
              ) : null}
              <dl>
                {facts
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
              </dl>
              <div className="city-plots-actions">
                {apply ? (
                  <a className="btn btn-accent btn-rect" href={apply} target="_blank" rel="noopener noreferrer">
                    {p.applyUrl ? "Apply for a plot" : "Open program page"}
                  </a>
                ) : null}
                {p.contactEmail ? <a href={`mailto:${p.contactEmail}`}>{p.contactEmail}</a> : null}
                {p.contactPhone ? <span>{p.contactPhone}</span> : null}
              </div>
              <p className="city-plots-sources">
                Source{p.sources.length > 1 ? "s" : ""}:{" "}
                {p.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 ? ", " : ""}
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.title}
                    </a>
                  </span>
                ))}
              </p>
            </article>
          );
        })}
      </div>

      {info.gardens.length > 0 ? (
        <div className="city-plots-gardens">
          <h3>Plot status by garden</h3>
          <p>As published by the program. Statuses change, so check the source before you visit.</p>
          <ul>
            {info.gardens.map((g) => (
              <li key={g.name}>
                <span className={`city-plots-status city-plots-status--${g.status}`}>{STATUS_LABEL[g.status]}</span>
                <span className="city-plots-garden-name">{g.name}</span>
                {g.note ? <span className="city-plots-garden-note">{g.note}</span> : null}
                <a href={g.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source for ${g.name}`}>
                  source
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {faqs.length > 0 ? (
        <div className="city-plots-faq">
          <h3>Quick answers</h3>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      ) : null}

      <p className="city-page-map-note">
        {checked ? `Checked against official pages on ${checked}. ` : ""}Rules and dates change, so
        confirm with the program before you plan your season. In the Growers Ground app you can turn on
        alerts for a garden and get a notification when gardeners or its coordinator report open plots.{" "}
        <Link href="/community-garden-plot-sign-up">Compare plot sign-ups in other cities</Link>.
      </p>
    </section>
  );
}
