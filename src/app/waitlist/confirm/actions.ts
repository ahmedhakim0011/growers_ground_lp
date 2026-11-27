"use server";

import { confirmWaitlist, type JoinResult } from "@/lib/waitlist.server";

export type ConfirmState = { result?: JoinResult; error?: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function confirmAction(_prev: ConfirmState, formData: FormData): Promise<ConfirmState> {
  const token = String(formData.get("token") ?? "");
  if (!UUID.test(token)) return { error: "This link doesn't work. It may be incomplete." };
  try {
    const result = await confirmWaitlist(token);
    if (!result) return { error: "This link doesn't work. It may be incomplete or out of date." };
    return { result };
  } catch {
    return { error: "Something went wrong. Please try the link again in a minute." };
  }
}
