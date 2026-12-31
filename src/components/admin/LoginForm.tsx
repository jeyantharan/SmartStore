"use client";

import { LockKeyhole } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useActionState, useId } from "react";
import { login, type LoginState } from "@/app/admin/actions";
import { AdminButton, Field, inputClass } from "./ui";

export function LoginForm() {
  const next = useSearchParams().get("next") ?? "/admin";
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const id = useId();
  const invalid = Boolean(state.error);

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-white/10 bg-ink-800 p-6">
      <input type="hidden" name="next" value={next} />
      <Field label="Username" htmlFor={`${id}-user`}>
        <input
          id={`${id}-user`}
          name="username"
          required
          autoFocus
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={invalid}
          className={inputClass}
        />
      </Field>
      <Field label="Password" htmlFor={`${id}-pass`} error={state.error}>
        <input
          id={`${id}-pass`}
          name="password"
          type="password"
          required
          autoComplete="current-password"
          aria-invalid={invalid}
          className={inputClass}
        />
      </Field>
      <AdminButton type="submit" disabled={pending} className="w-full">
        <LockKeyhole className="h-4 w-4" /> {pending ? "Checking…" : "Log in"}
      </AdminButton>
    </form>
  );
}
