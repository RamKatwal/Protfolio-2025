"use client";

import { useActionState, useEffect, useRef } from "react";
import { signGuestbook, type SignState } from "./actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initial: SignState = { status: "idle" };

export function GuestbookForm() {
  const [state, action, pending] = useActionState(signGuestbook, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const status = pending ? "Sending…" : state.message;

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-1">
        <label htmlFor="gb-name" className="text-muted-foreground">Name</label>
        <Input
          id="gb-name"
          name="name"
          maxLength={40}
          required
          autoComplete="name"
          aria-invalid={!!state.errors?.name}
          aria-describedby={state.errors?.name ? "gb-name-error" : undefined}
        />
        {state.errors?.name && <p id="gb-name-error" className="text-red">{state.errors.name}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="gb-message" className="text-muted-foreground">Message</label>
        <Textarea
          id="gb-message"
          name="message"
          maxLength={280}
          required
          aria-invalid={!!state.errors?.message}
          aria-describedby={state.errors?.message ? "gb-message-error" : undefined}
        />
        {state.errors?.message && <p id="gb-message-error" className="text-red">{state.errors.message}</p>}
      </div>
      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending} className="underline decoration-muted-foreground underline-offset-2 hover:decoration-foreground disabled:opacity-50">
          Sign
        </button>
        <p aria-live="polite" role="status" className={state.status === "error" && !pending ? "text-red" : "text-muted-foreground"}>
          {status}
        </p>
      </div>
    </form>
  );
}
