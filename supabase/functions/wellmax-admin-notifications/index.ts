import { createClient } from "jsr:@supabase/supabase-js@2";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const RECIPIENT = "wellmaxadvertisingmedia@gmail.com";
const SENDER = "noreply@wellmaxagency.com";
const PORTAL = "https://wellmaxagency.com/portal/admin.html";
const TABLE = "portal_admin_notification_outbox";
const response = (status: number) => new Response(null, { status });

Deno.serve(async (req) => {
  // No names, client addresses or message contents are accepted from a caller.
  if (req.method !== "POST") return response(405);
  if (Number(req.headers.get("content-length") || 0) > 256) return response(413);
  let eventId: string;
  try {
    const raw = await req.text();
    if (raw.length > 256) return response(413);
    const input = JSON.parse(raw);
    if (!input || typeof input.event_id !== "string" || !UUID.test(input.event_id) ||
        Object.keys(input).length !== 1) return response(400);
    eventId = input.event_id;
  } catch { return response(400); }

  const apiKey = Deno.env.get("BREVO_API_KEY");
  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!apiKey || !url || !serviceKey) return response(503);

  const db = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await db.rpc("wellmax_claim_admin_alert", { event_id: eventId });
  if (error) { console.error("Notification claim failed"); return response(503); }
  const event = data?.[0];
  if (!event) return response(204); // unknown, already processed, or rate limited
  const registration = event.kind === "registration";
  if (!registration && event.kind !== "message") return response(500);
  const subject = registration ? "WellMax: new client awaiting approval" : "WellMax: new client message";
  const message = registration
    ? "A new client has verified their email and requested access. Review pending accounts in the WellMax Admin Portal."
    : "A client has sent a new portal message. Sign in to the WellMax Admin Portal to view it securely.";

  const finish = async (patch: Record<string, unknown>) => {
    const { error } = await db.from(TABLE).update(patch).eq("id", event.id).eq("status", "sending");
    if (error) console.error("Notification status update failed");
    return !error;
  };
  try {
    const send = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", "accept": "application/json" },
      body: JSON.stringify({
        sender: { email: SENDER, name: "WellMax Client Portal" },
        to: [{ email: RECIPIENT }],
        subject,
        textContent: message + "\n\n" + PORTAL,
        tags: ["wellmax-portal-alert"]
      }),
      signal: AbortSignal.timeout(8000),
    });
    // Do not log provider response bodies or credentials.
    if (send.ok) {
      return response(await finish({ status: "sent", sent_at: new Date().toISOString() }) ? 204 : 503);
    }
    if (send.status === 429 && event.attempts < 5) {
      return response(await finish({ status: "queued", next_attempt_at: new Date(Date.now() + 60 * 60 * 1000).toISOString(), failure_code: "quota_429" }) ? 204 : 503);
    }
    await finish({ status: "failed", failure_code: "provider_" + send.status });
    return response(502);
  } catch {
    // Ambiguous delivery must not auto-retry and send duplicates.
    await finish({ status: "failed", failure_code: "delivery_unknown" });
    return response(502);
  }
});
