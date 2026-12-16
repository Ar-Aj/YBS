> Archived: EmailJS has been replaced by Web3Forms. Follow [web3forms-setup.md](./web3forms-setup.md). Do not use these old settings for the live form.

# YBS contact email setup

The form is wired to EmailJS, but delivery requires a configured EmailJS service and template. Do not reuse Crown's template or recipient.

## EmailJS dashboard

1. Connect the sender's email service in Email Services (or use an existing service authorized for YBS).
2. Create a dedicated YBS template with these settings:
   - To Email: `kent@yachtbroker.services` (fixed in the dashboard, not a visitor-controlled variable).
   - From Name: `Yacht Broker Services Website`.
   - From Email: use the connected service's default sender.
   - Reply-To: `{{reply_to}}`.
   - Subject: `Detailed Explainer Video Request from {{name}}`.
   - Keep automatic replies disabled. This form requests a video; it does not automatically deliver one.
3. Paste the HTML from [emailjs-contact-template.html](./emailjs-contact-template.html) into the template source editor and save. Keep the existing recipient and connected sender unchanged. Local edits do not update the saved EmailJS dashboard template.

4. Restrict allowed origins to the actual YBS production domain and intended preview/development URLs in the EmailJS security settings. The SDK throttle and honeypot are supplementary; they are not server-side spam protection.

## Project configuration

Set the following in `.env.local` locally and in the YBS Vercel project's Environment Variables:

```dotenv
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

These are browser-side identifiers, not mailbox passwords or private API keys. Obtain the service ID from Email Services, template ID from the new YBS template, and public key from Account. Do not put a private key or mailbox password in a NEXT_PUBLIC variable.

Restart the dev server after setting local variables. Redeploy Vercel after setting its variables; Next.js embeds public variables at build time.

## Verification

- Verify blank or malformed email is rejected before sending. Name, country code, and phone remain required.
- Submit with name, email, country code, and phone; verify receipt, reply-to, and the three contact fields. Market focus must not appear.
- Check spam/junk and EmailJS history if the inbox does not receive the message. A successful API response confirms acceptance, not inbox delivery.
- On rejection/network failure, the form must retain values and show the email/call fallback rather than “Message Sent.”

Official documentation: https://www.emailjs.com/docs/sdk/send/ and https://www.emailjs.com/docs/tutorial/creating-email-template/
