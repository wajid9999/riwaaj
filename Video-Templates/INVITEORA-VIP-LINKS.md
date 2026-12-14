# Riwaaji Royal Pakistani Wedding VIP

## Live links

- Royal VIP invitation preview: https://riwaaji-vip-invitation.riwaaji.workers.dev/preview?template=royal-vip
- Shared invitation editor and customer order form: https://riwaaji-vip-invitation.riwaaji.workers.dev/edit?template=royal-vip
- Private order inbox: https://riwaaji-vip-invitation.riwaaji.workers.dev/admin

## Shared editor

All active invitation templates use the same editor route. Each post supplies its own stable Template ID in the URL, for example `/edit?template=royal-vip`. The Worker resolves that ID to the matching template archive and serves the same editing experience.

To publish another template, add its ZIP to `Video-Templates`, register a unique ID and ZIP URL in `worker.js` with `active:true`, then publish the matching preview/edit links using that ID. Do not create another editor page or Worker.

## Customer order flow

1. Customer opens the editor for the selected Template ID.
2. Customer edits invitation details and adds or removes event cards.
3. The five-minute preview session starts only when the customer presses the preview button.
4. Customer enters contact/payment details and uploads the payment screenshot.
5. Order, template ID, edited invitation data and receipt are stored in the existing Cloudflare D1 database.
6. Admin reviews the order and receipt; approval creates a final invitation URL for the same template.

## Legacy order compatibility

Modern Pakistani is no longer an active template and cannot be selected for new editing or new orders. Its archived ZIP remains available only so previously stored orders/final links can still render. Existing order and payment records are not deleted.

## Infrastructure

- Worker: `riwaaji-vip-invitation`
- D1 database: `inviteora_orders`
- Shared editor source: `Video-Templates/editor.html`
- Worker source: `Video-Templates/worker.js`
- Active template ID: `royal-vip`


## Reusable wedding video studio

- Studio: https://riwaaji-vip-invitation.riwaaji.workers.dev/studio
- Upload an image or video, customize invitation content, menus, themes, fonts and effects, then export the project ZIP.
- This is a separate creative workspace; the customer order editor at `/edit?template=royal-vip` is unchanged.
