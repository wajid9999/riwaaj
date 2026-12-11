# Inviteora Modern Pakistani Wedding VIP

## Live links

- Live invitation preview: https://riwaaji-vip-invitation.riwaaji.workers.dev/preview
- Invitation editor and customer order form: https://riwaaji-vip-invitation.riwaaji.workers.dev/edit
- Private order inbox: https://riwaaji-vip-invitation.riwaaji.workers.dev/admin

## Customer order flow

1. Customer edits the invitation and adds only the required event cards (Mehndi, Mayun, Dholki, Nikkah, Baraat, Walima, Reception, Engagement, or custom).
2. One invitation can contain one or many events. Events can be added and removed.
3. The preview link and order session expire after five minutes.
4. Customer enters name, phone, amount paid, optional JazzCash transaction reference, and uploads a payment screenshot (image up to 2 MB).
5. Order details, event list, edited configuration, amount and screenshot are stored in Cloudflare D1.
6. Admin reviews the order and screenshot in the private order inbox and can approve or reject it.
7. Approval creates a final invitation URL with the preview watermark disabled.

## Blogger integration status

The private order inbox is ready as a separate admin page. Native Blogger comments/notifications are not yet connected. Publishing notifications inside the Blogger account requires authorizing the correct Blogger account through Google OAuth/API; that authorization has not been completed. Do not place the private order inbox on a public Blogger page. Email and WhatsApp notifications are intentionally disabled.

## Infrastructure

- Worker: riwaaji-vip-invitation
- D1 database: inviteora_orders
- Source editor: editor.html
- Original template package: inviteora-modern-pakistani-wedding-vip.zip

The existing invitation preview and original template remain in place; the customer editor is separate from Blogger.
