# Inviteora Modern Pakistani Wedding VIP

## Live links

- Live invitation preview: https://riwaaji-vip-invitation.riwaaji.workers.dev/preview
- Invitation editor and event/order form: https://riwaaji-vip-invitation.riwaaji.workers.dev/edit
- Private order dashboard: https://riwaaji-vip-invitation.riwaaji.workers.dev/admin

## Customer order flow

1. Customer edits invitation details and adds only the required events (Mehndi, Mayun, Dholki, Nikkah, Baraat, Walima, Reception, Engagement, or custom).
2. One invitation can contain one or many event details. Events can be added and removed.
3. The preview link expires after five minutes.
4. Customer enters name, phone, amount paid, optional JazzCash transaction reference, and uploads a payment screenshot (image up to 2 MB).
5. Order details, event list, edited configuration, amount and screenshot are stored in Cloudflare D1.
6. Admin reviews the order and screenshot in the private dashboard and can approve or reject it.
7. Approval creates a final invitation URL with preview watermark disabled.

## Add the private order panel to Blogger

Add an HTML/JavaScript gadget (or a page in HTML view) and paste:

```html
<iframe src="https://riwaaji-vip-invitation.riwaaji.workers.dev/admin" title="Inviteora Orders" loading="lazy" style="width:100%;min-height:850px;border:0;border-radius:12px"></iframe>
```

The embedded panel requires the private administrator key. This is an embedded order dashboard, not a native Blogger comment. Native Blogger admin notifications/comments still need Blogger account OAuth/API authorization; that connection is not enabled. Email and WhatsApp notifications are intentionally disabled for now.

## Infrastructure

- Worker: riwaaji-vip-invitation
- D1 database: inviteora_orders
- Source editor: editor.html
- Original template package: inviteora-modern-pakistani-wedding-vip.zip

The existing preview and original invitation template remain in place; the editor is served separately from Blogger.
