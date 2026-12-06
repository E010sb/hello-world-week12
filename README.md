# Koufuku Happiness Shelf

A website concept for **Koufuku Market**, a small East Asian grocery and bento shop at 28-02 42nd Rd, Long Island City, NY. The store has no website. This prototype is the homepage: a playful shelf where the store's popular products and bento boxes fall, stack, and can be dragged, tossed and tapped.

Final project for *Hello World: The Logic of Interaction*, SVA MFA Interaction Design, Fall 2026.

## Who it's for

Mainly Asian residents of Long Island City who already shop at Koufuku (my estimate is about 90% of shoppers; I still need to check this by observing in the store), plus newcomers curious about the snacks and bento.

## Core interaction (built)

1. Products drop onto the shelf one by one.
2. Drag a product to pick it up; release to drop or toss it. Bento boxes are heavier and bounce less than snacks.
3. Tap a product to open an info card with its name and a short line.

## How to run

- **Locally:** download the folder and open `index.html` in a browser. No install or server needed; the libraries are in `lib/`.
- **Online:** [GitHub Pages link: add after publishing]

## Status

| Part | Status |
| --- | --- |
| Homepage shelf: drop, drag, toss, tap | Built |
| Info card | Built |
| Bento section | Planned |
| Market section | Planned |
| Cart, order online, pick up in store | Planned (class version will use a simulated checkout, no real payment) |
| Real product illustrations | Planned: colored rectangles are stand-ins |
| Real product data | Planned: `products.js` is sample data |

## Checks

- **Ordinary case:** drag a snack onto the bento pile; it lands and stays.
- **Edge case, thrown off-screen:** speed is capped so items don't pass through the walls; if one leaves the screen anyway, it drops back in from the top.
- **Edge case, small screen / touch:** works at phone width; the info card moves to the bottom.
- **Accessibility:** the same products are listed as buttons for keyboard and screen-reader users; Esc closes the card.

## Where it runs

Everything runs in the visitor's browser: p5.js draws the canvas, Matter.js runs the physics, and product data is a local file. There is no server logic and no AI model running while someone uses the site. Hosting on GitHub Pages is planned.

## Credits

- **Interaction reference:** the homepage of [onecuriousdsouza.com](https://www.onecuriousdsouza.com/) by Ankita D'Souza (drag-to-reshelve product pile). No artwork or code was copied.
- **Libraries:** [p5.js](https://p5js.org/) (LGPL-2.1), [Matter.js](https://brm.io/matter-js/) (MIT).
- **Store information:** [NYC Tourism](https://www.nyctourism.com/articles/asian-culture-long-island-city/), [Atly](https://www.atly.com/location/KoufukuMarket). Snack names in the sample data come from NYC Tourism's description.
- **AI use:** Claude (Anthropic) drafted the first version of the code and this README from my concept and reference. [Describe what you changed, tested and decided yourself.]
- **Store:** this is a student concept project, not affiliated with or approved by Koufuku Market.
