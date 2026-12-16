# Resend contact delivery

The form calls POST /api/contact. The private RESEND_API_KEY is used only on the server and must never have a NEXT_PUBLIC prefix or be committed.

Configure RESEND_API_KEY and RESEND_FROM_EMAIL in .env.local and the Hostinger Node.js application environment. RESEND_FROM_EMAIL must be an email address at an actual verified Resend sending domain (for example website@notifications.yachtbroker.services only after that subdomain is verified). All domains on a key permission screen does not mean domain verification is complete.

Both variables activate Resend. Until both are configured the endpoint retains Web3Forms delivery. Failed Resend sends do not automatically retry through Web3Forms, avoiding possible duplicate messages.

Recipient stays kent@yachtbroker.services, reply-to is the validated visitor email, and the navy/gold template is in src/lib/contact-template.ts. Names, email and phone are escaped in HTML. HTTP success plus a Resend message ID is required before reporting success. Inbox delivery still needs recipient confirmation.

Deploy as a Next.js server application, not static files. Keep Microsoft 365 DNS records intact. Per-process throttling is best effort, not a substitute for hosting-level distributed abuse protection. No automatic video delivery or customer auto-reply is enabled.
