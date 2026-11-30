# SP නිෂ්පාදන

A responsive static storefront for traditional Sri Lankan sweets, arranged as a hero, About introduction, product catalogue, pickup and delivery guidance, contact section, and footer. Product data is loaded from `data/products.json`; product photos are stored under `assets/images/products/`. The hero uses `assets/images/hero/png.jpg` and falls back to a wine-colored background if the image is unavailable. The transparent mandala decorates the hero and rotates unless reduced motion is enabled. Colors in `css/style.css` are based on the user-provided palette in `css/palette.scss`. Noto Sans Sinhala is self-hosted under `assets/fonts/` and licensed under the SIL Open Font License.

## Run locally

Serve the project directory over HTTP so the browser can load the JSON module and product catalogue:

```powershell
python -m http.server 8000
```

Open <http://localhost:8000>. Product cards display their photos and use a styled fallback if an image cannot load.

## Design references

The provided palette source is in `css/palette.scss`, and the Figma motion reference is in `design/figma-frame-1.mp4`. The transparent decorative artwork is in `assets/images/decorative/mandala.png`.

## Ordering

Selecting a product opens a form that requires a whole-number quantity and delivery or pickup, and shows the calculated total as the quantity changes. The WhatsApp order includes the unit price and total. Delivery is limited to the areas around Kahawatha, Godakawela, and Palmadulla; customers are prompted to confirm their exact location and any delivery charges in WhatsApp. The site does not collect or store addresses.

WhatsApp and phone contact details are configured in `js/whatsapp.js`; links in the page are populated from that configuration.

## Cloudflare Pages deployment

1. Keep `assets/images/hero/png.jpg` in place to use the landscape photo in the hero section.
2. Push this project to a GitHub or GitLab repository.
3. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and select the repository.
4. Choose the production branch. Leave the build command empty and set the build output directory to `.` (the project root).
5. Save and deploy. Cloudflare Pages will publish `index.html` and the static asset folders.

There is no build step or package installation required.
