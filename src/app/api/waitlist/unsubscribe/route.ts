import { NextResponse, type NextRequest } from "next/server";
import { unsubscribeFromWaitlist } from "@/lib/waitlist.server";

export const runtime = "nodejs";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * RFC 8058 one-click unsubscribe. Mail apps (Gmail, Yahoo, Apple Mail) POST here from the
 * List-Unsubscribe header. POST only: link scanners use GET, so they can't unsubscribe people.
 */
export async function POST(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token") ?? "";
  if (!UUID.test(token)) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    await unsubscribeFromWaitlist(token);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}

/** People who open the URL in a browser get the confirm-button page. */
export function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token") ?? "";
  const url = request.nextUrl.clone();
  url.pathname = "/waitlist/unsubscribe";
  url.search = UUID.test(token) ? `?token=${token}` : "";
  return NextResponse.redirect(url);
}
