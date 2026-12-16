# YBS contact form — Web3Forms

The contact form posts name, email, and phone (including country code) to https://api.web3forms.com/submit. The recipient is determined by the Web3Forms access key, created under kent@yachtbroker.services. Confirm that recipient in the Web3Forms dashboard.

The supplied public form key is configured in src/lib/contact-email.ts so production builds work without the former EmailJS environment settings. NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY can override it; a different key can route submissions to a different recipient. No mailbox password, Outlook authorization, or private API key is needed.

Deploy the updated project. Remove obsolete NEXT_PUBLIC_EMAILJS_* settings from the hosting dashboard. No EmailJS template is used. Web3Forms generates the notification email from the submitted fields. Keep the archived EmailJS HTML only as a design reference.

Success requires both an HTTP success response and JSON success: true. Failures keep entered fields; successful submissions clear them and show Request Sent. Country code defaults to +1. Existing honeypot and duplicate-submit guard remain in place.

Verify dashboard domain restrictions allow www.yachtbroker.services and any intended test domain. A real submission and recipient confirmation are needed to verify inbox delivery; mock tests cannot confirm delivery. Check spam/junk if necessary.

Official integration: https://docs.web3forms.com/getting-started/installation
