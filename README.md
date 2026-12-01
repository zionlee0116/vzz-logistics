# VZZ Logistics

Responsive English/French marketing website based on the user-supplied VZZ Logistics logo and Cameroon website mockup. No build or dependency installation is needed.

## Preview

Run `node server.mjs`, then visit http://localhost:4174.

## Contact setup

The mockup email `contact@vzzlogistics.cm` is used at the user's request. The placeholder `+237 6XX XXX XXX` is displayed as supplied. WhatsApp buttons guide visitors to the request form until a real number is available; they do not link to an invalid number.

The form validates required fields, phone formatting, and date, then prepares a reviewable email. Visitors must send the email from their own email app. No message is sent or stored on a server. Copying the request is available as an alternative. Availability is confirmed by the team.

Update email recipients in `dist/index.html` and `dist/app.js`. When a real WhatsApp number is supplied, replace the `data-whatsapp` handler with a `https://wa.me/` link using the full international number without spaces or a plus sign.

## Assets

The original user-supplied images are retained in `dist/assets`. The truck and material imagery is displayed through CSS background positioning from the supplied design, preserving the original artwork. The supplied logo is displayed through a CSS viewport. Inter is bundled locally from the existing workspace font assets. No external image or font service is required.

## Hosting

`.openai/hosting.json` identifies the private Sites project and serves `dist` as static assets. The folder can also be deployed on any static host.
