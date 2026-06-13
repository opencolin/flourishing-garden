"use server";

// ONE server action for BOTH the membership application and the host proposal,
// discriminated by `kind`. Honest destination: if GARDEN_WEBHOOK_URL is set we
// POST there; otherwise we record the intent server-side. No fake SaaS backend.

export type FormState =
  | { status: "idle" }
  | { status: "ok"; message: string }
  | { status: "err"; message: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function record(kind: string, data: Record<string, string>) {
  const payload = { kind, ...data, submittedAt: new Date().toISOString(), source: "flourishing-garden" };
  const hook = process.env.GARDEN_WEBHOOK_URL;
  if (hook) {
    const r = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    if (!r.ok) throw new Error("delivery failed");
  } else {
    // Honest: the submission is captured in the server log until a delivery
    // backend (email/DB/webhook) is wired via GARDEN_WEBHOOK_URL.
    console.log("[garden] submission", payload);
  }
}

export async function submitToGarden(_prev: FormState, formData: FormData): Promise<FormState> {
  // honeypot — bots fill hidden fields; humans don't. Silently accept + drop.
  if (String(formData.get("company") || "").trim()) {
    return { status: "ok", message: "Thanks — received." };
  }

  const kind = String(formData.get("kind") || "apply");
  const get = (k: string) => String(formData.get(k) || "").trim();

  if (kind === "host") {
    const title = get("title");
    const email = get("email").toLowerCase();
    const format = get("format");
    const dates = get("dates");
    const access = get("access");
    if (!title) return { status: "err", message: "Your proposal needs a title." };
    if (!format) return { status: "err", message: "What format — a practice, a salon, a lab?" };
    if (!EMAIL.test(email)) return { status: "err", message: "Add a contact email we can reply to." };
    try {
      await record("host", { title, email, format, dates, access });
    } catch {
      return { status: "err", message: "Couldn’t submit just now — try again in a minute." };
    }
    return {
      status: "ok",
      message: "Proposal received. A Garden Lead will confirm fit, timing, and support — usually within a week.",
    };
  }

  // default: membership application
  const name = get("name");
  const email = get("email").toLowerCase();
  const why = get("why");
  if (!name) return { status: "err", message: "Tell us your name." };
  if (!EMAIL.test(email)) return { status: "err", message: "Enter a valid email." };
  if (why.length < 4) return { status: "err", message: "A line about what you'd bring would help." };
  try {
    await record("apply", { name, email, why });
  } catch {
    return { status: "err", message: "Couldn’t submit just now — try again in a minute." };
  }
  return {
    status: "ok",
    message: "Application received. We read on a rolling basis and reply within one to two weeks.",
  };
}
