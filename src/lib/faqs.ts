export type SiteFaq = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

/** Shown on the home page and in FAQPage JSON-LD. Keep claims true of the product today. */
export const siteFaqs: SiteFaq[] = [
  {
    q: "What is Growers Ground?",
    a: "Growers Ground is a map-first garden sharing app (also called a yard sharing app). Homeowners list unused yard space for free, gardeners nearby ask to grow there, and the host says yes or no. It also maps community gardens and lets neighbors share seeds for free. The Android app is on Google Play now and the iPhone app is coming soon. The website's garden maps and guides are free, and the waitlist tells you when the iPhone app and your city open.",
    link: { href: "/about", label: "About Growers Ground" },
  },
  {
    q: "How can I find a community garden near me?",
    a: "Start with a directory. The American Community Gardening Association has a Find-a-Garden search by ZIP code, and many city parks departments list their gardens. Our city pages map community gardens by metro. A listing does not mean plots are open, so contact the garden or its organizer before you visit.",
    link: { href: "/cities", label: "Community gardens by city" },
  },
  {
    q: "Where can I grow vegetables if I don't have a backyard?",
    a: "Most people combine two or three routes: a community garden waitlist for the long term, a yard share or container garden for this season, and volunteering at a garden to get to know the people there.",
    link: { href: "/gardening-without-a-backyard", label: "Gardening without a backyard" },
  },
  {
    q: "How can I share my unused garden space?",
    a: "Decide whether your space is suitable, check any lease, HOA or insurance limits, and choose what you want in return: nothing, a share of the harvest, or a price per season. On Growers Ground, listing a yard is free; you add photos, water, soil, tools, rules and parking, and you approve every request. Put the details in writing before anyone plants.",
    link: { href: "/share-your-yard", label: "Share your backyard" },
  },
  {
    q: "How do I connect with local gardeners?",
    a: "Talk to neighbors, then try gardening clubs, master gardener programs, community gardens and seed swaps. A small shared task, such as swapping seedlings, is an easier start than sharing a bed.",
    link: { href: "/local-gardeners", label: "Find local gardeners" },
  },
  {
    q: "Where can I find available gardening space?",
    a: "There is no single list of open plots. Ask community gardens directly about openings and waitlists, and ask neighbors or local groups about unused yards. Growers Ground shows shared yards on one map, with filters for distance, size and terms; the Android app is on Google Play now and the iPhone app is coming soon.",
    link: { href: "/find-garden-space", label: "Find garden space near you" },
  },
  {
    q: "Can I rent someone's backyard to grow vegetables?",
    a: "Yes. Renting a backyard garden is an agreement with the homeowner: some ask a price per season, many prefer a harvest share or help with upkeep, and some offer it free. On Growers Ground each yard shows its terms up front. Agree on water, access and an end date in writing before you plant.",
    link: { href: "/garden-space-for-rent", label: "Garden space for rent" },
  },
  {
    q: "Is there an app to find garden space?",
    a: "Growers Ground is a garden sharing app built for that: it maps shared yards near you, and each yard page shows the water, soil, tools, rules and parking before you ask. The Android app is on Google Play now and the iPhone app is coming soon; join the waitlist to hear when your city opens.",
    link: { href: "/how-it-works", label: "How garden sharing works" },
  },
  {
    q: "How is a yard share different from a community garden?",
    a: "A community garden plot is usually run by a city, nonprofit or garden association, often with a waitlist and fixed rules. A yard share is an agreement between a host and a gardener for one growing season. The host sets the terms, and the gardener asks to join.",
  },
  {
    q: "Will my exact address be shown on the map?",
    a: "No. Yards show an approximate pin. The exact address and access notes appear only after the host accepts your request.",
  },
  {
    q: "What do gardeners give hosts in return?",
    a: "The host chooses: free, a share of the harvest, or a price per season, shown on the yard page. Any payment for the yard goes directly between you and the host; Growers Ground does not handle payments for plots.",
  },
  {
    q: "What are the two map layers?",
    a: "The Yards layer shows private yards that hosts share. The Community layer shows public places such as community gardens, seed swaps and plots.",
  },
  {
    q: "Is there a swipe deck?",
    a: "No. You browse a map of yards, read each yard page, and send a request. You can chat once the host accepts.",
  },
  {
    q: "Does Growers Ground cost anything?",
    a: "Hosts list yards for free. Gardeners get one free request credit to ask for a yard. More credits come with the Season Pass (Growers Ground+) or a small pack on Google Play. A credit is used only when a host says yes; if the host says no or doesn't answer within 3 days, it comes back. Community features and seed sharing are free.",
  },
  {
    q: "Are the seeds free?",
    a: "Yes. Seed sharing on Growers Ground is always free: neighbors offer seeds they have extra of, you ask for some, and you arrange the handoff in chat. Seeds are never sold in the app.",
  },
  {
    q: "When will the app launch in my city?",
    a: "The Android app is on Google Play now and the iPhone app is coming soon. We are opening city by city across the US and Canada; join the waitlist and we will let you know when your area opens.",
    link: { href: "/#waitlist", label: "Join the waitlist" },
  },
];
