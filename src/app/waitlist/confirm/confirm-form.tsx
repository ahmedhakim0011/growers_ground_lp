"use client";

import { useActionState } from "react";
import { confirmAction, type ConfirmState } from "./actions";
import { SuccessPanel } from "@/components/WaitlistForm";

/** A button, not an automatic GET confirm, so email link scanners can't confirm on someone's behalf. */
export function ConfirmForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState<ConfirmState, FormData>(confirmAction, {});

  if (state.result) {
    return (
      <SuccessPanel
        confirmed
        joined={{ referralCode: state.result.referral_code, progress: state.result.progress }}
      />
    );
  }

  return (
    <form action={action}>
      <input type="hidden" name="token" value={token} />
      <button type="submit" className="btn btn-accent btn-rect" disabled={pending}>
        {pending ? "Confirming…" : "Confirm my email"}
      </button>
      {state.error ? (
        <p className="form-status error" role="alert" style={{ marginTop: 16 }}>
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
