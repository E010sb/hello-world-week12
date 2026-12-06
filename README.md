# Koufuku Happiness Shelf

A website concept for **Koufuku Market** (幸福, "happiness" in Japanese), a small East Asian grocery and bento shop at 28-02 42nd Rd, Long Island City, NY. The store has no website. This one has a playful homepage shelf, a build-your-own Bento page and a Market page, all feeding one pickup cart.

## Who it's for

LIC residents who already shop at Koufuku, many of them Asian (my estimate, still to check in the store), plus newcomers curious about the snacks and bento. The bento is popular and there is often a line, so ordering ahead and picking up is the main point.

## Pages

- **Homepage (`index.html`):** a physics shelf of today's sale items. Drag, toss and tap products.
- **Bento (`bento.html`):** today's menu (8 meat, 8 vegetable dishes). Small bowl = 2 dishes + rice or fried noodles + drink or soup; large bowl = 3 dishes + rice or noodles + drink or soup.
- **Market (`market.html`):** one shelf per aisle (snacks, drinks, pantry, frozen, beauty, stationery, kitchen) with price tags on the shelf edge.
- **Cart (`cart.html`):** pickup only. Choose a time, add a name, place the order, then follow its status: received → preparing → ready for pickup → picked up.

## Core interaction

1. Products drop onto the shelf one by one.
2. Drag to pick one up; let go to drop or toss it. Bento boxes are heavier and bounce less than snacks.
3. Tap a product to see its card: name, red SALE badge, old price struck through, new price. Tapping a bento also lifts its lid.
4. Add it to the cart, choose a pickup time, and place a **simulated** order.

## How to run

Download the folder and open `index.html` in a browser. Use the menu to reach Bento, Market and Cart. No install or server needed; the libraries are in `lib/`.

## How it works

![System map](docs/system-map.jpg)

**In.** The visitor shops online: picks items (Market), builds a bento (Bento) and checks out in the Cart, then sets up pickup: time, name and phone number.

**Browser, 4 pages.** Everything runs in the visitor's browser. The homepage shows sale products, Bento lets you pick a bento, Market shows products and prices, and Cart handles pickup. One set of data files feeds all four pages, and all pages share one cart saved in the browser.

**Out.** Products, bento, cart and order status.

- **No server · store not connected (simulated).** Nothing leaves the browser. Orders, menu and prices are samples. No online payment: you pay at pickup.
- **AI: only while building.** I gave the ideas, Claude wrote the code. No AI runs when someone uses the site.

**How it will work (planned):** send orders to the store, use its real menu, prices and photos, and publish on GitHub Pages so people can use it on their phones.

## User test

**Who:** my roommate Zipeng, an office worker, designer and regular Koufuku customer who lives in LIC. He agreed to try it and knew he could stop at any time.

**What he did:** played with the homepage shelf for a while and noticed everything on it was on sale; spent most of his time on the Bento page; built a bento to his own taste and placed the order without help.

**What he said:**
- He usually waits in line for bento, and doesn't go when it rains. Ordering ahead means he can pick it up on his way home from the subway.
- The site is cute; the physics shelf is the highlight. He asked if it would still work in a phone app.
- He never knew "Koufuku" means happiness and found that meaningful.
- Pickup-only makes sense for LIC residents. The Market layout feels new but has few products.
- He likes the Bento page most, especially the daily menu.
- As a designer he likes the consistent illustrations, but a first-time customer may not know what a dish is from the drawing alone.

**What I learned:** rain and the commute, not just the line, are the real reasons to order ahead. Illustrations work as a brand but can fail as information on a food menu.

**Next change:** a one-line description for each dish (ingredients, spicy, contains pork), so first-time customers know what they're ordering. Full notes: [`docs/user-test.md`](docs/user-test.md).

## Status

| Part | Status |
| --- | --- |
| Homepage shelf, product card, sale prices | Built |
| Bento page: daily menu, bowl builder, date and week strip | Built (sample menu and prices) |
| Market page: aisles, price tags | Built (sample products and prices) |
| Cart page: pickup times, details, order status | Built as a simulation: no payment, nothing sent to the store, status moves at demo speed |
| Illustrations | Built, drawn in code; bento contents are generic, not the store's real dishes |
| Real menu, prices and photos | Planned: needs the store |

## Checks

- **Ordinary case:** drag a snack onto the bento pile; it lands and stays.
- **Thrown off-screen:** speed is capped so items don't pass through walls; anything that still leaves drops back in from the top.
- **Phone / touch:** works at phone width; phones get fewer products so the pile fits.
- **Bento rules:** no dishes before a size; once the bowl is full, other dishes are disabled; "Add bento to cart" says what's missing until every step is done.
- **Sold out:** a sold-out bento and a sold-out dish (sample data) can't be added.
- **Pickup time:** slots start after the prep time (20 min with bento, 10 without) and stop before closing; late at night the first slots are tomorrow (sample hours 10 AM–9 PM).
- **Missing name / bad phone:** the order isn't placed and the page says what to fix.
- **Empty cart / reload:** an empty cart links to Bento and Market; an order in progress is still there after a reload.
- **Accessibility:** the shelf products are also listed as buttons for keyboard and screen-reader users; Esc closes cards.

## AI use

AI helped develop the software; no AI runs when someone uses the site.

- **Me:** the store, the audience and the change of direction from my Week 10 idea; the interaction reference; the site structure; the bento rules and daily menu; pickup only with an order status; the illustration style; every design change after reviewing each version; the user test.
- **Claude (Anthropic):** wrote the code and drew the illustrations in code from my ideas and feedback, researched the store online, drafted this README, and suggested some options I chose from (deep blue background, the opening bento lid, shelf price tags, the calendar strip, the order status steps).
- **What I checked:** I tried every page and flow and tested the key interaction with a real user (see `docs/user-test.md`).

## Credits

- **Interaction reference:** the homepage of [onecuriousdsouza.com](https://www.onecuriousdsouza.com/) by Ankita D'Souza (drag-to-reshelve product pile). No artwork or code was copied.
- **Illustration style references:** food illustrations I collected, including work signed noyahjung, ENHO, Kali Ciesemier and PaledyART. Used only as style direction; every illustration here is drawn from scratch in `art.js` and `dish-art.js`.
- **Libraries:** [p5.js](https://p5js.org/) (LGPL-2.1), [Matter.js](https://brm.io/matter-js/) (MIT).
- **Store information:** [NYC Tourism](https://www.nyctourism.com/articles/asian-culture-long-island-city/), [Atly](https://www.atly.com/location/KoufukuMarket).
- **Privacy:** the pickup name and phone stay in the visitor's own browser; nothing is sent anywhere.
- **Store:** a student concept project, not affiliated with or approved by Koufuku Market.

## Files

| File | What it does |
| --- | --- |
| `index.html`, `sketch.js`, `products.js` | Homepage shelf: physics, dragging, product card, sale items |
| `bento.html`, `bento.js`, `menu.js` | Bento page, bowl builder, today's sample menu |
| `market.html`, `market.js`, `aisles.js` | Market page and its products |
| `cart.html`, `checkout.js`, `cart.js` | Cart page, pickup and order status; one cart shared by all pages |
| `art.js`, `dish-art.js` | Illustrations drawn in code |
| `style.css` | All styles |
| `lib/` | p5.js and Matter.js |
| `docs/` | My system map drawing and user test notes |
| `PROCESS.md` | Process record: decisions, user test, commit history, what's next |
