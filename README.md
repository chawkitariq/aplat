# Aplat

A graphic style for the web: large flat colours, very bold titles, geometric characters with big eyes. Lively, crisp, a little funny. No gradients, no blur. *Aplat* is the French word for a flat area of colour.

[![Example website made with Aplat: a bike repair workshop with a mechanic, a red bike and a dog in its basket, above four pastel cards](docs/preview.png)](examples/workshop.html)

Open `index.html` to see everything, and `examples/workshop.html` for a complete site.

## Use it

```html
<link rel="stylesheet" href="aplat.css">
<script src="eyes.js" defer></script> <!-- optional: eyes follow the pointer -->
```

Copy `aplat.css` into your project. The theme follows the device, or is forced with `data-theme="light"` or `"dark"` on `<html>`. Fonts load from Google Fonts; host them yourself if the site must not load anything from outside.

| File | Role |
|---|---|
| `aplat.css` | Single source of colours, fonts, shapes and components |
| `illustrations/` | Six reusable drawings, and models for the next ones |
| `eyes.js` | Eye movement, for an SVG written inline in the page |
| `scripts/check.mjs` | Contrasts, and colours outside the palette |

## Compose a page

- **The drawing carries the page.** One large drawing on the first screen; without it the style turns ordinary.
- **Full-width bands**: `bg`, `bg-2`, then at least one large indigo `block`.
- **One giant element per screen**: a figure or a title. Everything else stays calm.
- **The `action` red is reserved** for the primary action and for small touches in drawings.
- **Pastels** are only for cards and drawing backgrounds, always with `on-pastel` text.
- **Shapes**: small radii (3 to 5 px), 2 px rules, a 7 px offset shadow with no blur.

## Draw

Everything is SVG, built from simple shapes, with the palette colours and a few neighbouring tints for skin, metal and shadows.

1. **Background** in `sky`, with a darker plane on the right (`#a6d3e2`) and two slanted white reflections at 28%.
2. **Figure** facing us, cropped by the bottom of the frame, filling almost the full height. No overall outline, no gradient.
3. **Light from the left**: each volume has its base colour and a single hard shadow on its right side.
4. **Eyes**: a white circle and an indigo pupil half its size. They are too big on purpose. Put the class `pu` on the pupil for `eyes.js`.
5. **Mouth**: one short line. Expression comes mostly from eyebrows and eyelids.
6. **One accessory** says who the character is: a tie, a monocle, a wrench, a pile of papers. A touch of red or yellow draws the eye to it.

Vary ages, skin tones and looks. Do not draw a real person without their consent.

## Avoid

- Gradients, blur, frosted glass, soft shadows, emoji in place of drawings.
- A page with no drawn character or object.
- `marker` for text: its contrast is too low. Write errors in `error`.
- A serious or very high-end subject: the palette is too cheerful.

## Before you ship

- [ ] `node scripts/check.mjs` exits with 0.
- [ ] Seen in light and dark, on desktop and at 390 px wide, with no overflow.
- [ ] The first screen has its drawing, and only one giant element.

## Licence

[MIT No Attribution](LICENSE) (MIT-0), code and illustrations included: use, modify and sell anything, no credit required.

The Overpass, Courier Prime and Doto fonts are not included. They come from Google Fonts and keep their own licence.
