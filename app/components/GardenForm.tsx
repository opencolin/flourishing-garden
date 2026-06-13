"use client";

import { useActionState } from "react";
import { submitToGarden, type FormState } from "../actions";

const initial: FormState = { status: "idle" };

const field =
  "w-full border-2 border-frame bg-canvas px-3 py-2 font-mono text-sm text-content placeholder:text-muted/60 focus:border-accent2 focus:outline-none";
const lbl = "eyebrow mb-1.5 block";

function Field({
  id,
  name,
  label,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className={lbl} htmlFor={id}>
        {label}
      </label>
      <input id={id} name={name} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete} className={field} />
    </div>
  );
}

export function GardenForm({ kind }: { kind: "apply" | "host" }) {
  const [state, action, pending] = useActionState(submitToGarden, initial);

  if (state.status === "ok") {
    return (
      <div className="card-hard p-6" role="status">
        <div className="eyebrow inline-flex items-center gap-2 text-accent">
          <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden /> Received
        </div>
        <p className="mt-3 font-serif text-lg leading-snug">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="kind" value={kind} />
      {/* honeypot — visually + a11y hidden, off the tab order */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="sr-only" />

      {kind === "apply" ? (
        <>
          <Field id="f-name" name="name" label="Name" required autoComplete="name" />
          <Field id="f-email" name="email" type="email" label="Email" required autoComplete="email" />
          <div>
            <label className={lbl} htmlFor="f-why">
              What would you bring?
            </label>
            <textarea
              id="f-why"
              name="why"
              rows={3}
              required
              placeholder="A line or two — what you'd practice, build, or host."
              className={field}
            />
          </div>
        </>
      ) : (
        <>
          <Field id="h-title" name="title" label="Title & intent" required placeholder="One line." />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="h-format" name="format" label="Format & size" required placeholder="Practice · salon · lab" />
            <Field id="h-dates" name="dates" label="Preferred dates & setup" placeholder="When, and what you need" />
          </div>
          <Field id="h-access" name="access" label="Access plan" placeholder="Members-only or public" />
          <Field id="h-email" name="email" type="email" label="Contact email" required autoComplete="email" />
        </>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="border-2 border-frame bg-accent px-5 py-2.5 font-mono text-sm uppercase tracking-[0.14em] text-canvas shadow-[4px_4px_0_var(--color-frame)] transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-60"
        >
          {pending ? "Sending…" : kind === "apply" ? "Submit application" : "Send proposal"}
        </button>
        {state.status === "err" && (
          <p className="font-mono text-sm text-[var(--color-signal)]" role="alert">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
