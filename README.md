# Koufuku Happiness Shelf

A website concept for **Koufuku Market**, a small East Asian grocery and bento shop at 28-02 42nd Rd, Long Island City, NY. The store has no website. This prototype is the homepage: a playful shelf where the store's popular products and bento boxes fall, stack, and can be dragged, tossed and tapped.

Final project for *Hello World: The Logic of Interaction*, SVA MFA Interaction Design, Fall 2026.

## Who it's for

Mainly Asian residents of Long Island City who already shop at Koufuku (my estimate is about 90% of shoppers; I still need to check this by observing in the store), plus newcomers curious about the snacks and bento.

## Core interaction (built)

1. Products drop onto the shelf one by one.
2. Drag a product to pick it up; release to drop or toss it. Bento boxes are heavier and bounce less than snacks.
3. Tap a product to open an info card with its name and a short line. Tapping a bento box also lifts its lid to show what's inside (generic stand-in compartments).
4. Add items to the cart, choose a pickup time and place a **simulated** pickup order.

## How to run

- **Locally:** download the folder and open `index.html` in a browser. No install or server needed; the libraries are in `lib/`.
- **Online:** [GitHub Pages link: add after publishing]

## Status

| Part | Status |
| --- | --- |
| Homepage shelf: drop, drag, toss, tap | Built |
| Info card | Built |
| Bento opens to show its contents | Built (stand-in compartments, not the real dishes) |
| Bento section | Planned |
| Market section | Planned |
| Cart, pickup time, place order | Built as a simulation: no payment, nothing sent to the store, cart empties on reload |
| Product illustrations | Built: drawn in code (`art.js`); bento contents are generic, not the store's real dishes |
| Real product data and prices | Planned: names, prices and the sold-out item in `products.js` are sample data |

## Checks

- **Ordinary case:** drag a snack onto the bento pile; it lands and stays.
- **Edge case, thrown off-screen:** speed is capped so items don't pass through the walls; if one leaves the screen anyway, it drops back in from the top.
- **Edge case, small screen / touch:** works at phone width; the info card moves to the bottom.
- **Edge case, sold out:** the Curry Bento is marked sold out in the sample data; its button is disabled and it can't be added.
- **Edge case, no pickup time:** placing an order without a time shows "Please choose a pickup time first."
- **Edge case, empty cart:** the cart shows a hint to tap something on the shelf.
- **Accessibility:** the same products are listed as buttons for keyboard and screen-reader users; Esc closes the card.

## Where it runs

Everything runs in the visitor's browser: p5.js draws the canvas, Matter.js runs the physics, product data is a local file, and the cart is kept in memory in the open tab. There is no server logic and no AI model running while someone uses the site. Hosting on GitHub Pages is planned.

## Credits

- **Illustration style references:** food illustrations I collected (including work signed noyahjung and ENHO): saturated color, soft gradients, grain, frosted containers. Used only as style direction; every illustration here is drawn from scratch in `art.js`, nothing was traced or copied.
- **Interaction reference:** the homepage of [onecuriousdsouza.com](https://www.onecuriousdsouza.com/) by Ankita D'Souza (drag-to-reshelve product pile). No artwork or code was copied.
- **Libraries:** [p5.js](https://p5js.org/) (LGPL-2.1), [Matter.js](https://brm.io/matter-js/) (MIT).
- **Store information:** [NYC Tourism](https://www.nyctourism.com/articles/asian-culture-long-island-city/), [Atly](https://www.atly.com/location/KoufukuMarket). Snack names in the sample data come from NYC Tourism's description.
- **AI use:** Claude (Anthropic) drafted the first version of the code and this README from my concept and reference. [Describe what you changed, tested and decided yourself.]
- **Store:** this is a student concept project, not affiliated with or approved by Koufuku Market.
