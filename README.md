# SP නිෂ්පාදන

A responsive static storefront for traditional Sri Lankan sweets, arranged as a hero, About introduction, product catalogue, pickup and delivery guidance, contact section, and footer. Product data is loaded from `data/products.json`; product photos are stored under `assets/images/products/`. The hero uses `assets/images/hero/png.jpg` and falls back to a wine-colored background if the image is unavailable. The transparent mandala decorates the hero and rotates unless reduced motion is enabled. Colors in `css/style.css` are based on the user-provided palette in `css/palette.scss`. Noto Sans Sinhala is self-hosted under `assets/fonts/` and licensed under the SIL Open Font License.

## Run locally

Serve the project directory over HTTP so the browser can load the JSON module and product catalogue:

```powershell
python -m http.server 8000
```

Open <http://localhost:8000>. Product cards display their photos and use a styled fallback if an image cannot load.

## Design references

The provided palette source is in `css/palette.scss`. The transparent decorative artwork is in `assets/images/decorative/mandala.png`.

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

---

# Project Handover & Development Notes

## 1. Project Overview

**Business:** SP නිෂ්පාදන  
**Project Type:** Static business storefront  
**Industry:** Traditional Sri Lankan sweets and food products  
**Primary Audience:** Customers in Sri Lanka  
**Primary Language:** Sinhala, with supporting English text  
**Ordering Method:** WhatsApp  
**Deployment Platform:** Cloudflare Pages

The website is designed to showcase traditional Sri Lankan sweets, provide product information, and allow customers to place enquiries and orders through WhatsApp.

This project does not currently implement a shopping cart, payment gateway, customer account system, or backend database.

## 2. Current Project Status

The following functionality is implemented:

- [x] Responsive website layout
- [x] Hero section
- [x] About section
- [x] Dynamic product catalogue
- [x] Product data loaded from JSON
- [x] Product ordering dialog
- [x] Quantity selection and total calculation
- [x] WhatsApp order message generation
- [x] Delivery and pickup selection
- [x] Contact information and phone links
- [x] Mobile navigation
- [x] Basic accessibility support
- [x] Image loading fallbacks
- [x] Reduced-motion support
- [x] Cloudflare Pages deployment configuration

### Outstanding work

- [ ] Obtain and replace existing product photographs with owner-provided photographs.
- [x] Verify every product name, price, and unit with the owner.
- [x] Confirm business description and branding information.
- [ ] Finalize the domain name.
- [ ] Update canonical and Open Graph URLs after the domain is finalized.
- [x] Confirm delivery areas and delivery charges.
- [x] Confirm pickup location and instructions.
- [ ] Obtain final owner approval of the website content.
- [ ] Complete final mobile and browser testing.

**Important:** Do not assume that existing website content is automatically verified business information. Confirm business-specific details with the owner before making changes or publishing.

## 3. Business Information

| Field | Current Information |
|---|---|
| Business Name | SP නිෂ්පාදන |
| Business Type | Traditional Sri Lankan sweets |
| WhatsApp | 0741722573 |
| Contact Number 1 | 0741572093 |
| Contact Number 2 | 0741722573 |
| Delivery Areas | Kahawatha, Godakawela, Palmadulla |
| Ordering Method | WhatsApp |
| Domain | Not finalized |

Contact numbers are configured in:

`js/whatsapp.js`

Numbers are stored in international format without the leading zero.

Do not change the contact information without confirming it with the business owner.

## 4. Product Information

Product information is maintained in:

`data/products.json`

Current catalogue:

| Product | Price | Unit |
|---|---:|---|
| මුං කැවුම් | Rs. 50 | Piece |
| හැදි කැවුම් | Rs. 50 | Piece |
| අලුවා | Rs. 30 | Piece |
| කොකිස් | Rs. 25 | Piece |
| දොදොල් | Rs. 1,000 | 1kg |
| මුං ගුලි | Rs. 40 | Piece |
| කිරිබත් | Rs. 60 | Piece |
| වැලිතලප | Rs. 30 | Piece |
| ලැවරිය | Rs. 60 | Piece |

**Important:** These are the prices currently configured in the project. Verify them with the owner before treating them as current selling prices.

### Adding a product

Add a new object to `data/products.json`:

```json
{
  "id": 10,
  "name": "Product Name in Sinhala",
  "englishName": "English Product Name",
  "price": 50,
  "unit": "piece",
  "image": "assets/images/products/product-name.jpg"
}
```

Requirements:

- Every product must have a unique positive integer ID.
- Product names must be provided in Sinhala and English.
- Price must be a positive number.
- Supported units are `piece` and `1kg`.
- Image paths must point to existing files.

When removing or modifying products, preserve unique IDs and check that the corresponding images exist.

## 5. Product Photography & Asset Management

Product images are stored in:

`assets/images/products/`

Current image files:

- `mung-kavum.jpg`
- `hadi-kavum.jpg`
- `aluwa.jpeg`
- `kokis.jpg`
- `dodol.jpg`
- `mung-guli.jpg`
- `kiribath.jpg`
- `welithalapa.jpg`
- `lavariya.jpg`

### Outstanding photography requirement

The existing product photographs should not automatically be considered final or owner-approved.

The business owner has been asked to provide original product photographs. These are still an outstanding content requirement.

Before final delivery:

1. Request original photographs from the owner.
2. Confirm that each photograph represents the correct product.
3. Prefer high-resolution images with consistent lighting.
4. Use consistent image dimensions and aspect ratios.
5. Avoid watermarks and screenshots where possible.
6. Replace the corresponding files in `assets/images/products/`.
7. Test every product card after replacing images.

Do not use unrelated stock photographs as representations of the actual products.

If the owner cannot provide photographs, the website can retain the existing images, but this limitation should be communicated before final approval.

### Other visual assets

| Asset | Location |
|---|---|
| Hero image | `assets/images/hero/png.jpg` |
| Decorative mandala | `assets/images/decorative/mandala.png` |
| Product photographs | `assets/images/products/` |
| Fonts | `assets/fonts/` |
| Favicons | `assets/icon/` |

## 6. Technical Architecture

This project uses plain HTML, CSS, and JavaScript.

No frontend framework, build system, or package installation is currently required.

### Directory structure

```text
chamidu/
│
├── assets/
│   ├── fonts/
│   ├── icon/
│   └── images/
│       ├── decorative/
│       ├── hero/
│       └── products/
│
├── css/
│   ├── animations.css
│   ├── palette.scss
│   ├── responsive.css
│   └── style.css
│
├── data/
│   └── products.json
│
├── design/
│
├── js/
│   ├── main.js
│   ├── products.js
│   └── whatsapp.js
│
├── index.html
└── README.md
```

### JavaScript responsibilities

| File | Responsibility |
|---|---|
| `main.js` | Navigation, contact links, hero image handling, reveal animations |
| `products.js` | Product loading, rendering, validation, order dialog and total calculation |
| `whatsapp.js` | Contact configuration and WhatsApp message generation |

### Styling responsibilities

| File | Responsibility |
|---|---|
| `style.css` | Main visual styling and layout |
| `responsive.css` | Responsive layouts and breakpoints |
| `animations.css` | Animation definitions |
| `palette.scss` | Original colour palette reference |

Keep product information in JSON rather than hardcoding product details into JavaScript.

## 7. Ordering Workflow

The current ordering workflow is:

1. Customer selects a product.
2. Website opens the order dialog.
3. Customer enters a whole-number quantity.
4. Customer selects delivery or pickup.
5. Website calculates the total.
6. Website generates a Sinhala WhatsApp message.
7. Customer is redirected to WhatsApp to continue the order.

### Delivery limitations

Delivery is currently configured for areas around:

- Kahawatha
- Godakawela
- Palmadulla

Customers are instructed to confirm their exact location and any delivery charges through WhatsApp.

The website does not collect or store customer addresses.

Pickup location and collection time must be confirmed through WhatsApp.

### Important technical note

The ordering system currently uses `window.open()` to open WhatsApp.

Test this workflow on desktop and mobile browsers. Consider implementing a fallback link if popup opening fails.

## 8. Client Responsibilities & Pending Approvals

The business owner is responsible for confirming:

- Business name and branding.
- Product names and descriptions.
- Product prices and units.
- Product photographs.
- Contact numbers.
- Delivery areas and charges.
- Pickup arrangements.
- Domain name.
- Final website content.

### Approval policy

Do not assume that a lack of feedback means every business detail is correct.

If the owner does not provide requested assets or information:

1. Record the missing information.
2. Inform the owner about the limitation.
3. Continue using available information where appropriate.
4. Do not invent business details.
5. Obtain confirmation before final publication.

Design feedback should be requested at defined milestones rather than repeatedly requesting general opinions.

## 9. Final Testing Checklist

Before publishing or handing over the website:

### Functionality

- [ ] Product catalogue loads successfully.
- [ ] All product images load.
- [ ] Product prices display correctly.
- [ ] Quantity validation works.
- [ ] Order totals are calculated correctly.
- [ ] Delivery selection works.
- [ ] Pickup selection works.
- [ ] WhatsApp messages contain correct product information.
- [ ] Contact links work.
- [ ] Navigation works.

### Responsive design

- [ ] Desktop layout tested.
- [ ] Tablet layout tested.
- [ ] Mobile layout tested.
- [ ] Small-screen layout tested.
- [ ] Dialog fits mobile screens.
- [ ] Buttons are comfortable to tap.

### Technical

- [ ] No JavaScript errors.
- [ ] No missing assets.
- [ ] No broken links.
- [ ] No incorrect metadata URLs.
- [ ] Favicon loads correctly.
- [ ] Accessibility basics checked.
- [ ] Reduced-motion preferences respected.

### Business verification

- [ ] Owner confirms product prices.
- [ ] Owner confirms product photographs.
- [ ] Owner confirms contact information.
- [ ] Owner confirms delivery information.
- [ ] Owner approves final website content.
- [ ] Domain and deployment details finalized.

## 10. Domain & Deployment Handover

The current HTML metadata references a temporary Cloudflare Workers domain.

Once the final domain is selected, update:

- Canonical URL.
- Open Graph URL.
- Open Graph image URL.
- Twitter image URL.
- Any other hardcoded references to the temporary domain.

Confirm that the client owns or controls the registered domain and has access to the relevant hosting and DNS accounts.

Deployment instructions are documented in the existing Cloudflare Pages Deployment section above.

---

## Handover Principle

The objective is to maintain a functional, maintainable website that accurately represents the business.

Future developers should preserve the existing working functionality unless a change is justified.

Do not introduce unnecessary frameworks, dependencies, or architectural complexity for this static storefront.

Business information must be verified with the owner. Missing assets and approvals must be documented rather than silently replaced with assumptions.
