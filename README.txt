# AL-NISA LUXE — WhatsApp Catalogue Website

A responsive static catalogue for **AL-NISA LUXE — Luxury You Can Afford**.

## Included in this package
- Official AL-NISA LUXE logo integrated in the header, hero and footer
- 24 current product entries with codes **0101–0124** and their supplied catalogue photographs
- Product search and category filters
- Product Details modal with a large product photograph and description
- Order / Enquire buttons with pre-filled WhatsApp messages
- Contact for Price display (no public prices and no payment gateway)
- Contact details: +91 90199 33097 and info@alnisaluxe.com
- Social links: Instagram, Facebook and YouTube
- Responsive desktop and mobile layout
- Upcoming collection tiles for outerwear & oud perfumes, lightweight jewellery, and ladies accessories

## Important note about 3D / 360-degree viewing
The supplied stock currently has one composite catalogue photograph per product. The website opens a larger product-image viewer, but a true rotatable 360-degree product view cannot be made accurately from one flat image. For a real 360-degree viewer, supply a sequence of approximately 8–12 photographs per product taken around the garment (or a genuine 3D model such as GLB/GLTF). Do not present a generated or simulated reverse side as the actual garment.

## Update stock every week
1. Add each new product photograph to `assets/products/` using a unique filename, preferably its product code (example: `0125.png`).
2. Open `products.js` in VS Code.
3. Add a new product object to `window.ALNISA_PRODUCTS` using this format:

```js
{code:"0125",title:"Your Product Name",category:"Abayas",description:"Accurate product details.",images:["assets/products/0125.png"]}
```

4. To add more views, include more image paths in the `images` array:

```js
images:["assets/products/0125-front.png","assets/products/0125-side.png","assets/products/0125-back.png"]
```

5. Save, preview the website, then commit and push the updated files to GitHub.

To remove an unavailable product, delete its object from `products.js`. Keep image files in the folder if you want to reuse them later. Product codes should never be reused for a different item.

## Preview locally
Open this folder in VS Code. In the terminal, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Publish with GitHub Pages
1. Create or open your GitHub repository.
2. Upload the **contents** of this folder (make sure `index.html` is at the repository root).
3. Commit the files to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub will provide the published `github.io` address.

For `www.alnisaluxe.com`, configure the domain's DNS records with your domain provider and add the custom domain in GitHub Pages settings. Enable HTTPS after DNS verification. DNS values can vary by provider; follow the current GitHub Pages custom-domain instructions.

## Configuration
Edit `config.js` to update the WhatsApp number or business email. WhatsApp number must be international format with digits only (India example: `91` + mobile number).

## Before launch
- Verify every photo, title and description against physical stock.
- Confirm the product code and availability before accepting an order.
- Product prices and stock are intentionally confirmed through WhatsApp.
