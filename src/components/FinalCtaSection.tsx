import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { StoreBadges } from "./StoreBadges";

export function FinalCtaSection() {
  return (
    <section className="final-cta final-cta-cal" aria-labelledby="final-cta-heading">
      <div className="container final-cta-inner" data-reveal data-motion-y="36">
        <Image
          className="final-cta-art"
          src="/images/illustrations/welcome.svg"
          alt=""
          width={276}
          height={262}
          aria-hidden
        />
        <h2 id="final-cta-heading">Get Growers Ground</h2>
        <p>
          Out now on Google Play. The iPhone app is coming soon: join the
          waitlist to hear when it&apos;s ready and when your city opens.
        </p>
        <StoreBadges prominence="hero" />
        <p className="final-cta-note">
          <Link href="/privacy">Privacy Policy</Link> ·{" "}
          <Link href="/terms">Terms of Service</Link> ·{" "}
          <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </p>
      </div>
    </section>
  );
}
