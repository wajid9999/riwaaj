# Inviteora Modern Pakistani Wedding VIP

## Live links

- Live invitation preview: https://riwaaji-vip-invitation.riwaaji.workers.dev/preview
- Invitation editor and event/order form: https://riwaaji-vip-invitation.riwaaji.workers.dev/edit
- Private order dashboard: https://riwaaji-vip-invitation.riwaaji.workers.dev/admin

## Current order flow

1. Customer edits invitation details and adds one or more event cards (Mehndi, Mayun, Dholki, Nikkah, Baraat, Walima, Reception, Engagement, or custom).
2. A five-minute editing/preview session is enforced when the order is submitted.
3. Customer enters name and phone, supplies JazzCash transaction reference if available, and uploads a payment screenshot (image up to 2 MB).
4. Order details, selected events, edited invitation configuration and screenshot are stored in Cloudflare D1.
5. Admin reviews the order in the private dashboard and can approve or reject it.
6. Approval creates a final invitation URL without an added watermark layer.

## Infrastructure

- Worker: riwaaji-vip-invitation
- D1 database: inviteora_orders
- Template package: inviteora-modern-pakistani-wedding-vip.zip
- Source editor: editor.html

The editor and preview remain separate from Blogger. The private order dashboard is the review surface. Native Blogger comment/notification publishing is not yet connected; it requires Blogger account authorization/API access. Email and WhatsApp notifications are intentionally not enabled.

