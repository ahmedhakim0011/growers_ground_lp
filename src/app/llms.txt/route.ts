import { getAllGuides, isGuideIndexable } from "@/lib/guides";
import { getAllMetros, isMetroIndexable } from "@/lib/metros";
import { landingPages } from "@/lib/landing-pages";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text site summary for AI assistants and crawlers (llmstxt.org format). */
export function GET() {
  const guides = getAllGuides().filter(isGuideIndexable);
  const cities = getAllMetros().filter(isMetroIndexable);

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} is a map-first garden sharing (yard sharing) app and website that connects people who want garden space with hosts who have an unused backyard, across the US and Canada. It is a software product (not a ground-cover or landscaping supplier). The Android app is on Google Play; the iPhone app is coming soon.`,
    "",
    "One Map. Everyone Knows Where to Grow.",
    "",
    "## How the app works",
    "- Hosts list unused yard space for free, with photos, size, terms and details: water, soil, tools, rules and parking.",
    "- Each host sets the terms: free, a share of the harvest, or a price per season. Any payment for a yard goes directly between the two people; Growers Ground does not handle payments for plots.",
    "- Gardeners find yards on a map with filters, then send a request. The host says yes or no.",
    "- Asking for a yard uses a request credit. Free accounts get one; more come with the Growers Ground+ Season Pass or a credit pack on Google Play. A credit is used only when a host says yes and comes back if the host says no or doesn't answer within 3 days.",
    "- Yards show an approximate pin. The exact address appears only after the host accepts.",
    "- Seed sharing is always free: neighbors offer and request seeds, and seeds are never sold in the app.",
    "- A community layer maps community gardens, seed swaps and plots, with groups, events, Q&A and a shared garden log.",
    "",
    "## Seasonal guides",
    `- Community garden plot sign-ups for 2027, city by city with official links: ${siteConfig.url}/community-garden-plot-sign-up`,
    `- Allotment and community gardens in Canada (with a French section for Québec): ${siteConfig.url}/allotment-gardens-canada`,
    `- Seed swaps near you, including National Seed Swap Day (January 30, 2027): ${siteConfig.url}/guides/seed-swaps`,
    "",
    "## Status",
    `- The Android app is on Google Play: ${siteConfig.playStoreUrl}. The iPhone app is coming soon. Cities open one by one across the US and Canada; a waitlist is on the home page.`,
    "- The website's community garden maps and guides are free and need no account.",
    "- A garden on the map does not necessarily have open plots. City pages name their data sources.",
    "",
    "## Founder",
    `- ${siteConfig.founder.name}: ${siteConfig.founder.url}`,
    "",
    "## Key pages",
    `- [Home](${siteConfig.url}/): what the app does and the waitlist`,
    `- [About](${siteConfig.url}/about): who we are and official profiles`,
    `- [Community gardens by city](${siteConfig.url}/cities): mapped community gardens in US and Canadian metros`,
    `- [Growing guides](${siteConfig.url}/guides): free guides on finding, sharing and starting gardens`,
    `- [Support](${siteConfig.url}/support): contact and help (${siteConfig.supportEmail})`,
    "",
    "## What people use it for",
    ...landingPages.map(
      (p) => `- [${p.title}](${siteConfig.url}/${p.slug}): ${p.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")}`,
    ),
    "",
    "## Guides",
    ...guides.map(
      (g) => `- [${g.title}](${siteConfig.url}/guides/${g.slug}): ${g.summary}`,
    ),
    "",
    "## City pages",
    ...cities.map(
      (m) =>
        `- [Community gardens in ${m.cityLabel}](${siteConfig.url}/cities/${m.slug})`,
    ),
    "",
    "## Official profiles",
    ...siteConfig.sameAs.map((u) => `- ${u}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
