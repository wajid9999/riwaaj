# Riwaaji Invitation Templates

The project uses one shared editor and one Cloudflare Worker. Each active template is registered by a unique Template ID in `worker.js`.

Current active template: `royal-vip`

- Preview: https://riwaaji-vip-invitation.riwaaji.workers.dev/preview?template=royal-vip
- Edit/order: https://riwaaji-vip-invitation.riwaaji.workers.dev/edit?template=royal-vip

Add future templates by adding their ZIP archive and registering a new active Template ID. Do not create duplicate editor pages or Workers. Legacy archives may remain inactive solely to render existing orders.


## Reusable video studio

- Studio: https://riwaaji-vip-invitation.riwaaji.workers.dev/studio
- Shared creative studio for image/video backgrounds, optional invitation menus, theme colors (including Silver and Golden), English/Urdu font selection, effects and ZIP export.
- The customer `/edit` route and existing order/payment flow remain separate and unchanged.
