import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmForm } from "./confirm-form";

export const metadata: Metadata = {
  title: "Confirm your email",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function ConfirmPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const token = typeof sp.token === "string" ? sp.token : "";
  const valid = UUID.test(token);

  return (
    <main className="container" style={{ maxWidth: 560, padding: "96px 20px", textAlign: "center" }}>
      <h1 style={{ fontSize: 28, marginBottom: 12 }}>{valid ? "Confirm your spot" : "This link doesn't work"}</h1>
      {valid ? (
        <>
          <p style={{ marginBottom: 24 }}>One tap and you&apos;re confirmed. We&apos;ll email you when Growers Ground opens near you.</p>
          <ConfirmForm token={token} />
        </>
      ) : (
        <p>
          It may be incomplete. <Link href="/#waitlist">Join the waitlist again</Link> and we&apos;ll send a fresh link.
        </p>
      )}
    </main>
  );
}
