"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AppFeatureScreenshot } from "./AppFeatureScreenshot";

const features = [
  {
    id: "community-hub",
    tab: "Community hub",
    title: "What's growing near you, every time you open it",
    description:
      "A seasonal planting guide tuned to your zone, community gardens and seed swaps nearby, and one tap to ask a question or host an event. Community is free for everyone.",
    slot: "community-hub",
    label: "Community hub",
    screenshot: {
      src: "/images/app/community-hub.jpg",
      width: 506,
      height: 1100,
      alt: "Community hub with a November planting guide, quick actions, and Explore tiles for garden spots, groups, and journals",
    },
  },
  {
    id: "journals-groups",
    tab: "Garden log & groups",
    title: "Log your season, together",
    description:
      "Keep a shared garden log with your host or friends: weekly tips, photos and harvest counts. Plus neighborhood groups, events and Q&A.",
    slot: "journals-groups",
    label: "Journals",
    screenshot: {
      src: "/images/app/journals.jpg",
      width: 506,
      height: 1100,
      alt: "Journals screen with season logs, progress bars, and an add journal button",
    },
  },
] as const;

const dualPhoneTabs = new Set<string>([]);

const tiltedDeviceTabs = new Set<(typeof features)[number]["id"]>([
  "community-hub",
  "journals-groups",
]);

type TabIndicator = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export function AppScreenshotsSection() {
  const [active, setActive] = useState<(typeof features)[number]["id"]>(
    features[0].id,
  );
  const panel = features.find((f) => f.id === active) ?? features[0];

  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const [indicator, setIndicator] = useState<TabIndicator | null>(null);
  const [indicatorReady, setIndicatorReady] = useState(false);

  const syncIndicator = useCallback(() => {
    const list = tablistRef.current;
    const btn = tabRefs.current.get(active);
    if (!list || !btn) return;

    setIndicator({
      left: btn.offsetLeft,
      top: btn.offsetTop,
      width: btn.offsetWidth,
      height: btn.offsetHeight,
    });
    setIndicatorReady(true);
  }, [active]);

  useLayoutEffect(() => {
    syncIndicator();

    const list = tablistRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => syncIndicator());
    observer.observe(list);
    for (const btn of tabRefs.current.values()) {
      observer.observe(btn);
    }

    return () => observer.disconnect();
  }, [syncIndicator]);

  useLayoutEffect(() => {
    const onResize = () => syncIndicator();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [syncIndicator]);

  return (
    <section
      className="app-screens-section"
      id="app-screenshots"
      aria-labelledby="app-screens-heading"
    >
      <div className="container app-screens-header" data-reveal data-motion-y="36">
        <h2 id="app-screens-heading">What&apos;s inside Growers Ground?</h2>
        <p className="section-lead app-screens-lead">
          Shared yards, free seeds, community gardens and a garden log you
          keep with friends. A look at the community side of the app.
        </p>
      </div>

      <div
        className="app-screens-tabs-wrap container"
        data-reveal
        data-motion-y="28"
        data-motion-delay="0.06"
      >
        <div
          ref={tablistRef}
          className="app-screens-tabs"
          role="tablist"
          aria-label="App features"
        >
          {indicator ? (
            <span
              className={`app-screens-tab-indicator${indicatorReady ? " is-visible" : ""}`}
              aria-hidden="true"
              style={{
                width: indicator.width,
                height: indicator.height,
                transform: `translate(${indicator.left}px, ${indicator.top}px)`,
              }}
            />
          ) : null}
          {features.map((feature) => (
            <button
              key={feature.id}
              ref={(node) => {
                if (node) tabRefs.current.set(feature.id, node);
                else tabRefs.current.delete(feature.id);
              }}
              type="button"
              role="tab"
              aria-selected={active === feature.id}
              className={`app-screens-tab${active === feature.id ? " is-active" : ""}`}
              onClick={() => setActive(feature.id)}
            >
              {feature.tab}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`container app-screens-panel${dualPhoneTabs.has(active) ? " app-screens-panel--host-dual" : ""}${tiltedDeviceTabs.has(active) ? " app-screens-panel--device-tilt" : ""}`}
        role="tabpanel"
        data-reveal-stagger
        data-motion-stagger="0.12"
      >
        <div key={`copy-${active}`} className="app-screens-copy app-screens-enter-copy">
          <h3>{panel.title}</h3>
          <p>{panel.description}</p>
          <a className="btn btn-accent btn-rect" href="/#waitlist">
            Join the waitlist
          </a>
        </div>
        <div key={`device-${active}`} className="app-screens-device app-screens-enter-device">
          <AppFeatureScreenshot
            screenshot={panel.screenshot}
            slot={panel.slot}
            priority={false}
            framed
            className={`app-screens-device-shot${tiltedDeviceTabs.has(active) ? " app-screens-device-shot--tilt" : ""}`}
          />
        </div>
      </div>
    </section>
  );
}
