# WellMax admin email alerts

This optional backend adds new verified registration and incoming client-message emails through the existing Brevo account. No billing change is needed. Emails contain no customer names, addresses, message content, files or credentials. The recipient is fixed to the WellMax business inbox.

## Deployment
1. In Supabase Edge Functions, create `wellmax-admin-notifications` from its index.ts file. Disable gateway JWT verification **for this function only**, because the database supplies an opaque random outbox ID rather than a user JWT. The function can only claim a valid private queued event; caller input cannot set recipient or content. Do not change other authentication or security settings.
2. The owner generates a Brevo API key and enters it privately in Supabase Edge Function Secrets as `BREVO_API_KEY`. Never put it in GitHub, SQL, the frontend or chat. The function uses Supabase's built-in server-only credentials.
3. Apply `supabase/admin-notifications.sql` in SQL Editor. The migration enables free pg_net and pg_cron. It does not grant any additional client access. The named once-per-minute job invokes at most 5 pending alerts and caps attempts per calendar day to 60, preserving the free sender allowance. No HTTP calls when there is nothing to send.
4. Test a verified internal registration and a message from an approved test workspace. Confirm both arrive in the business inbox; inspect the outbox counts and Brevo transactional logs. Existing accounts/messages are not backfilled. Confirm the previous auth and message functions still work.

## Monitoring and recovery
The outbox records queued, sending, sent and failed status; the provider's successful acceptance is not proof of inbox delivery. A 429 is retried after an hour, up to 5 attempts. Other failures require investigation. A sending row older than five minutes means investigate before retrying, to avoid duplicate emails. Do not expose the outbox over the client API. The SQL includes health and safe rollback commands. 
