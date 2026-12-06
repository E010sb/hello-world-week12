# Process record

> **About the commit history:** I built the earlier versions of this project with Claude in a separate workspace, saving each version as I went. On Dec 5 I committed those saved versions to this repository in their real order. The commit messages only say "step N", so the table below says what each one changed and why. From now on I commit changes as I make them, with clear messages.

| Commit | What changed | Why |
| --- | --- | --- |
| step 0 | First prototype: physics shelf with colored stand-in shapes, drag, toss, tap card | Test the core interaction first |
| step 1 | Labels never upside down, card moved below the wordmark, bigger pile | Labels were hard to read; the card covered the title |
| step 2 | Bento lid opens on tap | Make bento feel different from snacks |
| step 3 | Simulated cart and pickup order | Test the order-ahead idea (no real payment) |
| step 4 | Original grainy illustrations; deep blue background | Stand-in shapes looked plain; the illustrations stand out on blue |
| step 5 | 9 more products, bigger pile, removed prototype note | The homepage felt empty |
| step 6 | Sale prices on cards; one shared cart for all pages | The homepage shows today's deals; the cart must work across pages |
| step 7 | Bento page: daily 8 meat + 8 veg dishes, small/large bowl builder | Koufuku is known for bento and the menu changes every day |
| step 8 | Top-down dish illustrations instead of color dots | Dots didn't show what the dishes are |
| step 9 | Food fills the bento tray compartments | Plates inside a bento box looked wrong |
| step 10 | Date and week strip on Bento; Market aisles; Cart page with pickup times and order status | Show the daily menu; finish the shopping and pickup flow |
| step 11 | My system map drawing, How it works, AI use, user test notes | Week 12 documentation |

## Week 10 · Ideas (Nov 23)

My three directions were a small game, a website for a local shop, and a poster generator. My proposal combined the last two: a website for a shop near me plus a poster generator the owner could use for holiday and discount posters.

## Week 11 · Change of direction and prototype (Nov 30)

### Change of direction
I dropped the poster generator because it felt too ordinary, and I wanted a project that shows what I like most: visuals and interaction. I kept the shop website and gave it one strong interaction. I chose Koufuku Market in LIC: almost everyone in the neighborhood has been there, its bento is famous, and it has no website.

### Reference
The homepage of onecuriousdsouza.com by Ankita D'Souza, where products sit in a pile you can drag and "reshelve". I wanted the same playful feeling for a grocery store, with the store's own products and bento.

### What I built
The homepage shelf: products drop, can be dragged and tossed, and a tap opens an info card.

### One decision and why
Bento boxes are heavier and bounce less than snacks, so the two sides of the store (bento counter and market) feel different in the hand.

## Week 12 · Dry run (Dec 7)

### What I built since Week 11
- Original illustrations for every product, drawn in code, on a deep blue background.
- Sale prices on the homepage cards: everything on the shelf is today's deal.
- Bento page: today's 8 meat and 8 vegetable dishes, small and large bowl builder, date and week strip.
- Market page: aisles by category with price tags on the shelf edge.
- Cart page: pickup only, pickup time slots, name and phone, order status.

### One decision and why
**Illustrations instead of real photos.** Illustrations give the whole site one consistent style and don't need the store's photo permission. The user test showed the cost: a first-time customer may not recognize a dish from the drawing alone.

### Other decisions
- **Pickup only, no delivery.** The audience lives nearby; pickup is simple for the store and fits how people already shop there.
- **Bowl rules from the real store.** Small bowl = 2 dishes + rice or fried noodles + drink or soup; large bowl = 3 dishes + rice or noodles + drink or soup.
- **A daily menu with a date.** The dishes change every day, so the date and week strip come first on the Bento page.

### Alternatives I compared
- Yellow background vs. deep blue: blue made the colorful illustrations stand out.
- Colored blocks vs. illustrations: illustrations made the shelf feel like a real store.
- Names printed on products vs. a name tag on hover: hover kept the illustrations clean.
- Dishes on plates vs. food filling the bento compartments: filling the tray looks like a real bento.

### User test
My roommate Zipeng, a regular Koufuku customer, built a bento and placed an order on his own. Rain and the subway commute were his main reasons to order ahead. He liked the illustrations as a designer but said a first-time customer might not know what a dish is. Full notes: `docs/user-test.md`.

### Change after the user test
Next: add a one-line description to each dish (ingredients, spicy, contains pork) so first-time customers know what they are ordering.

### AI use
See the AI use section in `README.md`: I gave the ideas and made the decisions; Claude wrote the code and drew the illustrations in code.

### Still needs checking
- The store's real menu, prices and photos, and permission to use them.
- Who actually shops at Koufuku (my estimate is that most shoppers are Asian LIC residents).
- How the site feels on a real phone.
