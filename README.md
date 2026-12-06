# Koufuku Happiness Shelf

A website concept for **Koufuku Market**, a small East Asian grocery and bento shop at 28-02 42nd Rd, Long Island City, NY. The store has no website. The site has a playful homepage shelf, a build-your-own Bento page and a Market page, all feeding one pickup cart.

Final project for *Hello World: The Logic of Interaction*, SVA MFA Interaction Design, Fall 2026.

## Who it's for

Mainly Asian residents of Long Island City who already shop at Koufuku (my estimate is about 90% of shoppers; I still need to check this by observing in the store), plus newcomers curious about the snacks and bento.

## Pages

- **Homepage (`index.html`)**: the playful shelf. Every product on it is today's deal.
- **Bento (`bento.html`)**: build your own bento from today's dishes and pick it up in the store.
- **Cart (`cart.html`)**: review items, choose a pickup time (pickup only, no delivery), add a name, place the order, then follow its status: received → preparing → ready for pickup → picked up.
- **Market (`market.html`)**: walk the aisles. One shelf per category (snacks, drinks, pantry, frozen, beauty, stationery, kitchen), price tags on the shelf edge, tap a product to add it to the cart.

## Core interaction (built)

1. Products drop onto the shelf one by one.
2. Drag a product to pick it up; release to drop or toss it. Bento boxes are heavier and bounce less than snacks.
3. Tap a product to open an info card with its name and a short line. Tapping a bento box also lifts its lid to show what's inside (generic stand-in compartments).
4. The card shows a red SALE badge, the old price struck through and the sale price.
5. Add items to the cart, choose a pickup time and place a **simulated** pickup order.

## Bento page (built)

Koufuku's dishes change every day. The page shows today's 8 meat and 8 vegetable dishes (sample menu in `menu.js`).

- **Small bowl 小碗:** 2 dishes + rice or fried noodles + a drink or soup
- **Large bowl 大碗:** 3 dishes + rice or noodles + a drink or soup

Visitors choose a size, pick their dishes, a base and a drink or soup. A bento preview fills in as they choose, and the finished bento goes into the same cart as the shelf items.

## How to run

- **Locally:** download the folder and open `index.html` in a browser (click **Bento** in the menu for the bento page). No install or server needed; the libraries are in `lib/`.
- **Online:** [GitHub Pages link: add after publishing]

## Status

| Part | Status |
| --- | --- |
| Homepage shelf: drop, drag, toss, tap | Built |
| Info card | Built |
| Bento opens to show its contents | Built (stand-in compartments, not the real dishes) |
| Sale prices on the shelf | Built (sample prices) |
| Bento page: today's dishes, small/large bowl builder, date and week strip | Built (sample menu and prices) |
| Market page: aisles by category, shelf price tags, sale tags | Built (sample products and prices) |
| Cart page: items, pickup-only time slots, name/phone, order status | Built as a simulation: no payment, nothing sent to the store, status moves at demo speed; cart and order are stored only in this browser |
| Product illustrations | Built: drawn in code (`art.js`); bento contents are generic, not the store's real dishes |
| Real product data and prices | Planned: names, prices and the sold-out item in `products.js` are sample data |

## Checks

- **Ordinary case:** drag a snack onto the bento pile; it lands and stays.
- **Edge case, thrown off-screen:** speed is capped so items don't pass through the walls; if one leaves the screen anyway, it drops back in from the top.
- **Edge case, small screen / touch:** works at phone width with touch; phones get fewer products on the shelf so the pile fits.
- **Edge case, bento rules:** dishes can't be picked before a size; once the bowl is full, the other dishes are disabled; switching from large to small drops the extra dish; "Add bento to cart" stays disabled and says what is missing until every step is done.
- **Edge case, sold-out dish:** Salt & pepper shrimp is marked sold out in the sample menu and can't be picked.
- **Edge case, sold out:** the Curry Bento is marked sold out in the sample data; its button is disabled and it can't be added.
- **Edge case, pickup time:** slots start after the prep time (20 min with bento, 10 min without) and stop before closing; late at night the first slots are tomorrow morning (sample hours 10 AM–9 PM).
- **Edge case, missing name / bad phone:** the order isn't placed and the page says what to fix.
- **Edge case, empty cart:** the cart page links to the Bento and Market pages; the order button is disabled.
- **Edge case, reload:** an order in progress is still shown after reloading the cart page.
- **Accessibility:** the same products are listed as buttons for keyboard and screen-reader users; Esc closes the card.

## How it works

![System map](docs/system-map.jpg)

**In.** The visitor shops online: picks items (Market), builds a bento (Bento), and checks out in the Cart. Then they set up pickup: time, name and phone number.

**Browser, 4 pages.** Everything runs in the visitor's browser. Homepage shows sale products; Bento lets you pick a bento; Market shows products and prices; Cart handles pickup. One set of data files feeds all four pages, and all pages share one cart saved in the browser.

**Out.** Products, bento, cart and order status (received → preparing → ready → picked up).

- **No server · store not connected (simulated).** Nothing leaves the browser. Orders, menu and prices are samples. No online payment: you pay at pickup.
- **AI: only while building.** I gave the ideas, Claude wrote the code. No AI runs when someone uses the site.

## How it will work (planned)

Send orders to the store, use its real menu, prices and photos, and publish on GitHub Pages for phones.

## Credits

- **Illustration style references:** food illustrations I collected (including work signed noyahjung and ENHO): saturated color, soft gradients, grain, frosted containers. For the dish pictures, top-down food illustrations I collected (including work signed Kali Ciesemier and PaledyART). Used only as style direction; every illustration here is drawn from scratch in `art.js` and `dish-art.js`, nothing was traced or copied.
- **Interaction reference:** the homepage of [onecuriousdsouza.com](https://www.onecuriousdsouza.com/) by Ankita D'Souza (drag-to-reshelve product pile). No artwork or code was copied.
- **Libraries:** [p5.js](https://p5js.org/) (LGPL-2.1), [Matter.js](https://brm.io/matter-js/) (MIT).
- **Store information:** [NYC Tourism](https://www.nyctourism.com/articles/asian-culture-long-island-city/), [Atly](https://www.atly.com/location/KoufukuMarket). Snack names in the sample data come from NYC Tourism's description.
- **Privacy:** the pickup name and phone stay in the visitor's own browser (localStorage); nothing is sent anywhere.
- **Store:** this is a student concept project, not affiliated with or approved by Koufuku Market.

## AI use

AI helped develop the software; no AI runs when someone uses the site.

- **Me:** the store, the audience and the change of direction from my Week 10 idea; the interaction reference; the site structure (sale shelf, Bento, Market, Cart); the bento rules and daily menu; pickup only with an order status; the illustration style; every design change after reviewing each version; the user test.
- **Claude (Anthropic):** wrote the code and drew the illustrations in code from my ideas and feedback, researched the store online, drafted this README, and suggested some options I chose from (deep blue background, the opening bento lid, shelf price tags, the calendar strip, the order status steps).
- **What I checked:** I tried every page and flow, and tested the key interaction with a real user (see `docs/user-test.md`).

## Files

| File | What it does |
| --- | --- |
| `index.html`, `sketch.js` | Homepage shelf: physics, dragging, product card |
| `products.js` | Shelf products, sample regular and sale prices |
| `art.js` | Product illustrations drawn in code, plus a shape kit for Market products |
| `bento.html`, `bento.js` | Bento page and the bowl builder |
| `menu.js` | Today's sample menu: dishes, bowl sizes, bases, drinks |
| `dish-art.js` | Top-down dish illustrations drawn in code |
| `market.html`, `market.js` | Market page: aisles, product card |
| `aisles.js` | Market products by aisle, sample prices |
| `cart.js` | Cart shared by all pages, plus the quick-view drawer |
| `cart.html`, `checkout.js` | Cart page: pickup time, details, order status (simulated) |
| `style.css` | All styles |
| `lib/` | p5.js and Matter.js |
| `docs/` | System map (my drawing), user test notes |
| `PROCESS.md` | Process record: decisions, user test, what's next |
