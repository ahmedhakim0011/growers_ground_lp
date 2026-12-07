import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/LegalPageShell";
import { absoluteUrl, socialMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About Growers Ground: the garden-sharing app" },
  description:
    "Growers Ground is a map-first app that connects gardeners with hosts who share yard space across the US and Canada. Learn how it works and where to find us.",
  alternates: { canonical: "/about" },
  ...socialMetadata({
    title: "About Growers Ground: the garden-sharing app",
    description:
      "Growers Ground is a map-first app that connects gardeners with hosts who share yard space across the US and Canada.",
    path: "/about",
  }),
};

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${absoluteUrl("/about")}#aboutpage`,
    url: absoluteUrl("/about"),
    name: `About ${siteConfig.name}`,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <LegalPageShell
      title={`About ${siteConfig.name}`}
      lastUpdated="December 7, 2026"
      eyebrow="Company"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <p>
        <strong>{siteConfig.name}</strong> is a garden-sharing app and website
        that connects people who want to grow food with neighbors who have
        yard space to share. It is built for gardeners and hosts in the United
        States and Canada.
      </p>

      <p>
        Our idea fits in one line: <strong>One Map. Everyone Knows Where to
        Grow.</strong> Urban gardeners without land, homeowners with unused
        yards, first-time growers, experienced gardeners and garden clubs all
        look for each other in different places. We want to put them on one map.
      </p>

      <h2>Who is behind it</h2>
      <p>
        Growers Ground was founded by{" "}
        <a href={siteConfig.founder.url} target="_blank" rel="noopener noreferrer">
          {siteConfig.founder.name}
        </a>
        , a senior software engineer with more than seven years of experience
        building mobile apps. You can also find Ahmed on{" "}
        <a href={siteConfig.founder.instagram} target="_blank" rel="noopener noreferrer">
          Instagram (@ahmedbuildapps)
        </a>
        ,{" "}
        <a href={siteConfig.founder.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>{" "}
        and{" "}
        <a href={siteConfig.founder.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        .
      </p>

      <h2>Where the product is today</h2>
      <p>
        The Android app is{" "}
        <a href={siteConfig.playStoreUrl} target="_blank" rel="noopener noreferrer">
          on Google Play
        </a>{" "}
        now, and the iPhone app is coming soon. We are opening city by city
        across the US and Canada; you can{" "}
        <Link href="/#waitlist">join the waitlist</Link> to hear when your area
        opens and when the iPhone app is ready. The community garden maps and guides on this website are free to
        use now, with no account.
      </p>

      <h2>What Growers Ground does</h2>
      <ul>
        <li>
          <strong>A map of shared yards.</strong> Hosts list unused yard space
          for free, with photos, water, soil, tools, rules and parking.
          Gardeners filter by distance, size and terms instead of scrolling a
          feed.
        </li>
        <li>
          <strong>The host says yes or no.</strong> Gardeners send a request;
          the host approves every one. Yards show an approximate pin, and the
          exact address appears only after a yes.
        </li>
        <li>
          <strong>The host&apos;s terms.</strong> Each yard is free, shared for
          part of the harvest, or priced per season. Any payment for a yard
          goes directly between the two people; Growers Ground does not handle
          payments for plots.
        </li>
        <li>
          <strong>Free seed sharing.</strong> Neighbors offer and request seeds
          for free. Seeds are never sold in the app.
        </li>
        <li>
          <strong>Community places.</strong> Community gardens, seed swaps,
          and other public-good spots sit on their own map layer, with groups,
          events and a garden log you can keep with friends.
        </li>
      </ul>

      <h2>Where our garden data comes from</h2>
      <p>
        Our city maps use OpenStreetMap and, where we can confirm the licence,
        official open data such as NYC Parks GreenThumb and the Atlanta Regional
        Commission. Each city page names its sources and the changes we made. We
        do not add gardens from any other source, and we only index a city page
        once it has at least 10 mapped gardens.
      </p>
      <p>
        Being on our map does not mean a garden has open plots. Records can be
        out of date, so contact a garden or its organizer before you visit. To
        report a mistake, email{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.
      </p>

      <h2>Explore</h2>
      <ul>
        <li>
          <Link href="/cities">Community gardens by city</Link> — mapped
          gardens across US and Canadian metros.
        </li>
        <li>
          <Link href="/guides">Free growing guides</Link> — finding a
          garden, starting one, and growing in your region.
        </li>
        <li>
          <Link href="/#waitlist">Join the waitlist</Link> — we are rolling out
          city by city.
        </li>
      </ul>

      <h2>Find us</h2>
      <ul>
        <li>
          Website: <a href={siteConfig.url}>growersground.com</a>
        </li>
        <li>
          Instagram:{" "}
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            @growersgroundapp
          </a>
        </li>
        <li>
          Facebook:{" "}
          <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer">
            Growers Ground
          </a>
        </li>
        <li>
          TikTok:{" "}
          <a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer">
            @growersground
          </a>
        </li>
        <li>
          Support:{" "}
          <a href={`mailto:${siteConfig.supportEmail}`}>
            {siteConfig.supportEmail}
          </a>{" "}
          · <Link href="/support">Support page</Link>
        </li>
      </ul>

      <p>
        Not to be confused with ground-cover or landscaping suppliers:{" "}
        {siteConfig.name} is a software product for sharing garden space.
      </p>
    </LegalPageShell>
  );
}