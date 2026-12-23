# HAFoods website

One-page website for HAFoods pure desi ghee, Rahim Yar Khan. Plain HTML, CSS and JavaScript with no build step.

## Structure

```
index.html        Page content
css/styles.css    All styles
js/main.js        WhatsApp links, quantity and price, scroll animations
images/           Optimised images (WebP)
favicon.png
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Framework preset: **Other**. Leave the build command and output directory empty.
4. Deploy.

## Things to update

- WhatsApp number: `WHATSAPP_NUMBER` at the top of `js/main.js`.
- Prices: `data-price` on each `.product` in `index.html`, and the price shown in the same card.
- Map: the `iframe` in the contact section. In Google Maps, open the shop, choose **Share > Embed a map**,
  and paste its `src`.
- Address: the contact section and the footer in `index.html`.
- Social links: the Facebook, TikTok and YouTube links in the footer.
- Heading font: the site asks for "PP Neue Montreal" first. To use it, add the licensed `.woff2` files to
  a `fonts/` folder and an `@font-face` rule at the top of `css/styles.css`. Until then it uses Inter Tight.
