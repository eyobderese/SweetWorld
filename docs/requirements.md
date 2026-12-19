# Sweet World website: requirements

Written from the team task sheet (tabs "Start here", "Tasks", "Who owns what"
and "Open questions") as it stood on 19 December 2026. The sheet stays the
place where tasks and status are tracked. This document says what the finished
website must do.

Where the sheet is unclear or leaves something out, there is a block marked
**Recommendation**. Those are suggestions, not decisions. Section 10 lists them
all in one table with who should decide.

## 1. What we are building

A website for Sweet World, a chocolate and coffee café at Flamingo, Addis
Ababa. The client saw four design options and chose option A, "Daylight". We
keep the existing Daylight starter project and change it; there is no new
codebase.

The website has three jobs:

1. Tell people about the café: what it is, where it is, when it is open and
   how to reach it.
2. Show the menu and the packaged products, and let a customer send an order
   to the café through Telegram.
3. Let the café staff update the menu, products, photos and prices themselves.

## 2. Decisions already made

These were decided in the team meeting. They are fixed unless the team reopens
them.

| # | Decision | What it means |
| --- | --- | --- |
| D1 | No subscriptions | The weekly and monthly coffee and chocolate subscriptions in the design are removed. |
| D2 | Ordering goes through Telegram | No online payment and no checkout page. The customer fills a cart and presses "Order on Telegram". Telegram opens the café's chat with the order typed in, and the customer presses Send. |
| D3 | The backend is for the menu only | The only backend is an admin page where the café updates menu items, products, photos and prices. Orders never touch it. |
| D4 | Bigger hero | The photo at the top of the homepage covers most of the screen and rotates between 3–4 photos. |
| D5 | Contact Us replaces the newsletter | The café has no newsletter, so that block becomes a Contact Us section. |
| D6 | One round of client feedback | The client sends all changes in one list. We fix them together and redeploy once. |
| D7 | Only edit your own files | Anyone who needs a change in another person's part asks that person. |

## 3. Not part of this project

- Online payment, a checkout page and customer accounts.
- Subscriptions.
- A newsletter or any email sign-up.
- Storing orders. The café sees orders only in its Telegram chat.
- Stock levels. The site does not know how many of an item are left.
- The three design options the client did not choose.

> **Recommendation:** the Daylight shop cards show a "Low stock" badge and a
> "Grind" choice on coffee beans. Remove the badge, because nothing tracks
> stock. Keep the grind choice only if the café really grinds to order.

## 4. Who does what

| Person | Role |
| --- | --- |
| Eyob | Developer. Project structure and shared styles; menu, shop and ordering. |
| Imran | Developer. Backend, admin page, deployment and hosting. |
| Fuad | Developer. Final review and sign-off. |
| Abela | Talks to the client, collects content, tests the site, handles the offer. |

**Unclear: who owns the nine homepage information sections.** The sheet gives
three different answers:

- "Tasks" tab, task 3: owner is Eyob.
- "Who owns what" tab: owner is Imran.
- "Open questions" tab: calls Locations "Fuad's Locations section".

> **Recommendation:** treat Eyob as the owner, because the Tasks tab is the one
> people work from and Eyob has already built these sections. Update the "Who
> owns what" and "Open questions" tabs to match, so client feedback is sent to
> the right person in task 7.

## 5. What the website must do

Every requirement has a number so it can be referred to in feedback and
testing.

### 5.1 Homepage information sections (task 3)

The homepage shows these sections from top to bottom. All of them must look
right on a phone and on a laptop.

| # | Section | Requirement |
| --- | --- | --- |
| H1 | Announcement bar | A thin strip at the very top with today's real opening hours. If the hours are not known, the bar is removed. |
| H2 | Navigation bar | Links: Menu, Shop, Our story, Locations, Contact, and a "Visit us" button. Each link scrolls to its section. "Menu" may go to the full menu page. No Subscriptions link and no cart icon. |
| H3 | Hero | A large photo covering most of the screen that changes automatically between 3–4 photos. On top of it: the name "Sweet World", the motto and the buttons. |
| H4 | Info strip | A thin row under the hero with real facts only: branch, hours, delivery. Anything we cannot confirm is removed, such as the rating and review count. |
| H5 | Our story | The real founding story, one short paragraph, with a real photo. |
| H6 | Gallery | Real photos of the inside of the café. |
| H7 | Locations | For each branch: address, opening hours, phone and a map link. No "[Next branch]" placeholder. With one branch, no branch filter buttons. |
| H8 | Contact Us | Shows the café's Telegram and phone, or a small form (name and message) that opens Telegram with the message typed in. No backend. |
| H9 | Footer | Only links that work, plus address, phone and social media. |

> **Recommendation (H3):** people who are reading should be able to stop the
> photos changing, so add a pause button, and keep the photo still for
> visitors whose device asks for reduced motion. Hero photos should be
> landscape and at least 1920 px wide, or they look blurry at this size.

> **Recommendation (H4):** the strip mentions delivery, but nothing in the
> sheet says the café delivers. Ask the client. If they do not deliver, remove
> that fact here and the delivery choice in O6.

> **Recommendation (H7):** show an embedded map as well as the map link. It
> costs nothing and saves the visitor a tap.

> **Recommendation (H9):** show a social media icon only when we have the real
> link for it, so the page never has a button that goes nowhere.

### 5.2 Menu, shop and ordering (task 4)

| # | Requirement |
| --- | --- |
| O1 | **Menu preview on the homepage** ("What people come back for"): the featured items, chocolate drinks first, each with an "Add to order" button, and a "See the full menu" link. |
| O2 | **Full menu page**: a new page with every menu item grouped by category. Each item shows photo, name, description, price and "Add to order". |
| O3 | **Shop on the homepage** ("Take the shelves home"): packaged products such as chocolate bars, spreads and coffee beans. Only products the café really sells, each with "Add to order". |
| O4 | **Cart button**: a floating button that shows how many items are in the cart. |
| O5 | **Cart panel**: opened by the cart button. The customer can change quantities, remove items and see the total. The cart is kept in the browser; there is no backend. |
| O6 | **"Order on Telegram"**: a button in the cart that builds a message listing the items, quantities and total, and opens the café's Telegram chat with that message typed in. |
| O7 | The whole flow works on a phone and on a laptop. |

Done when a customer can add items from the menu or the shop and Telegram
opens with the correct order.

> **Recommendation (O2):** put the page at `/menu`, and make the "Menu" link
> in the navigation bar and "See the full menu" both go there.

> **Recommendation (O3), open question "keep a separate shop?":** keep the
> shop as one homepage section that uses the same cart as the menu. It is
> already designed and costs little. If the client confirms fewer than three
> or four packaged products, drop the section and list those products as a
> category on the menu page.

> **Recommendation (O5):** keep the cart when the page is reloaded or the
> customer comes back later the same day, and empty it after the order is sent
> to Telegram.

> **Recommendation (O6), what the order message should contain.** The sheet
> only says items, quantities and total. A café cannot act on that alone, so
> the cart should also ask for:
> - pickup or delivery;
> - for delivery, the area or address, as free text;
> - an optional note, for example "less sugar".
>
> The customer's name is not needed, because Telegram shows the café who sent
> the message. A good message looks like this:
>
> ```
> New order from the Sweet World website
>
> 2 x House hot chocolate — 2 x [price] = [amount] ETB
> 1 x Artisan dark bar — [price] ETB
>
> Total: [total] ETB
> Pickup / Delivery to: [area or address]
> Note: [note]
> ```

> **Recommendation (O6), open question "how do customers pay?":** the site
> takes no payment, so the message should end with one fixed line saying how
> payment works, for example "Payment: cash or Telebirr when you receive your
> order". The client chooses the wording. Until they do, end the message with
> "Please confirm my order and how to pay."

> **Recommendation (O6), open question "which Telegram account?":** a link
> can only pre-type a message into a chat with one account that has a public
> username. It cannot do that for a group or a channel. So the café needs one
> account with a username, ideally one for the business and not a staff
> member's personal account, on a phone that is watched during opening hours.
> Use the same account for Contact Us (H8). Test the link on Android, iPhone
> and Telegram Desktop before the client sees it.

> **Recommendation:** also ask the client whether there is a minimum order,
> a delivery fee, and the hours during which they accept orders. If orders are
> only accepted while the café is open, the cart should say so.

### 5.3 Backend and admin page (task 5)

| # | Requirement |
| --- | --- |
| B1 | A database that stores menu items and shop products. |
| B2 | An API, a link that returns the list of items in the agreed format (see section 6). |
| B3 | An admin page with a login. Café staff can add, edit and delete items, upload a photo, change a price and mark an item as featured. |
| B4 | The café's real menu and products are entered through the admin page, which also tests that it works. |
| B5 | The backend code lives in its own files, separate from the website's pages. |
| B6 | A change made in the admin page shows up on the website. |

> **Recommendation, open question "how does the backend plug in?":** build it
> inside the same Next.js project, with the admin page under `src/app/admin/`
> and the API under `src/app/api/`. That is one project to deploy and it
> matches what the meeting suggested.

> **Recommendation (B6), keeping the hosting free:** visitors should not
> cause a database read on every page view. Build the menu into the page and
> rebuild only that data when staff press Save in the admin page. Then the
> server does work a few times a day, when the menu changes, and the site
> stays far inside a free plan however many people visit. Do not have the page
> ask the API again on a timer.

> **Recommendation (B1, B3):** choose the database and the photo storage with
> task 9 in mind. If they are services that stay where they are when the site
> moves from Vercel to our own server, the move is only the website. If they
> are tied to Vercel, everything moves twice.

> **Recommendation (B3):** the sheet does not say who can log in. Give the
> café one staff account and keep one for us. Limit photo uploads to images
> and shrink them on upload, because phone photos are several megabytes each
> and the menu shows many at once. Ask before deleting an item, so a wrong tap
> does not remove it.

### 5.4 Content from the client (task 1)

The site shows placeholder text in [square brackets] and stand-in photos until
this arrives. Everything goes in one shared folder.

| # | Content | Used in |
| --- | --- | --- |
| C1 | Photos in four folders: Hero (3–4, chocolate drinks featured), Menu (one per item), Gallery (inside the café), Story (founders, early days) | H3, O1–O3, H6, H5 |
| C2 | A short motto to show under the name "Sweet World" | H3 |
| C3 | The founding story, one short paragraph | H5 |
| C4 | Every branch: address, opening hours, phone number, Google Maps link | H1, H4, H7, H9 |
| C5 | The full menu: name, short description, price and category for each item | O1, O2 |
| C6 | The packaged products they sell, with prices | O3 |
| C7 | The café's Telegram username | O6, H8 |
| C8 | The domain name they want, if they have one | Task 9 |

> **Recommendation:** also ask for the things the sheet does not list but the
> site needs: links to their social media pages (H9), whether and where they
> deliver (H4), how customers pay (O6), opening hours on public holidays (H7),
> and whether the site should be in English only.

> **Recommendation, language:** the sheet does not mention language. Build
> the first version in English only and ask the client whether they want
> Amharic. Adding a second language later is real work, so it should be
> quoted separately.

### 5.5 Putting it online (tasks 6 and 9)

| # | Requirement |
| --- | --- |
| P1 | **Preview**: the website and the backend are deployed on Vercel's free plan, with a free database and free photo storage, so the client can see the site and give feedback. |
| P2 | An admin login is created for the café. |
| P3 | **Final hosting**: after the client approves, the site moves to one server of our own that we also use for future clients. |
| P4 | The café's domain is connected, with HTTPS and backups. |
| P5 | The café staff get a short guide with screenshots: how to add and edit menu items, photos and prices. |

> **Recommendation (P1):** Vercel's free plan is meant for personal,
> non-commercial projects and has a small monthly limit on server work. That
> is fine for a short client preview and is one more reason to move to our own
> server once the client approves.

> **Recommendation (P3):** a site this small runs comfortably on the smallest
> server option the team listed. Choose on how reliable the provider is and
> how easy it is to pay for and upgrade, not on size.

> **Recommendation (P4):** backups must cover the database and the uploaded
> photos, not only the code, and somebody should restore one once to prove it
> works.

> **Recommendation, open question "domain name?":** agree the domain with the
> client before task 9 starts, since registering one can take days. Register
> it in the client's name so they keep it whoever hosts the site.

### 5.6 Testing, feedback and sign-off (tasks 7 and 10)

| # | Requirement |
| --- | --- |
| T1 | Abela opens the preview on a phone and a laptop, clicks every link and button, and places a test order through to Telegram. |
| T2 | No [square brackets] are left on the site and every photo is Sweet World's own. |
| T3 | Each problem goes to whoever owns that part of the site. |
| T4 | The client gets the link and sends all their changes in one list (D6). The list is split by owner, everyone fixes their part, and the new version goes online. |
| T5 | Fuad reviews the homepage sections, menu, shop and ordering on phone and laptop; checks that real content, links and admin updates work; and confirms hosting, backups and the staff guide are ready. |

Done when all checks pass and the site is signed off for delivery.

### 5.7 The offer to the client (task 8)

Abela writes an offer covering hosting and maintenance and agrees it with the
team before it goes to the client. Maintenance is sold as a package, security
updates are included, small changes are charged at a set price, and redesigns
are quoted separately. The figures are in the task sheet and are deliberately
not repeated here, because this repository is public.

## 6. The shape of an item

The sheet says Eyob and Imran agree the fields once, and lists them: name,
description, price, category, photo, featured or not, menu item or shop
product. It does not fix names or types.

> **Recommendation:** use this shape. Eyob builds on a file with made-up
> items in this shape; Imran's API returns the same.
>
> | Field | Type | Notes |
> | --- | --- | --- |
> | `id` | text | Never changes, so a cart saved in the browser still matches. |
> | `kind` | `"menu"` or `"shop"` | Menu item or packaged product. |
> | `name` | text | |
> | `description` | text | One or two sentences. |
> | `price` | number | In Birr. A number, not text, so the cart can add up. |
> | `category` | text | For example "Hot drinks", "Chocolate", "Food". |
> | `photo` | text | Link to the photo. Empty if there is none yet. |
> | `featured` | true or false | Shown in the homepage menu preview. |
> | `available` | true or false | Lets staff hide an item for a while without deleting it. |
> | `order` | number | Position inside its category. Lets chocolate drinks come first. |
>
> `available` and `order` are not in the sheet. `order` is needed to meet
> "chocolate drinks first". `available` is for the day something runs out.

## 7. Requirements for the whole site

| # | Requirement | From |
| --- | --- | --- |
| Q1 | Every section and the whole ordering flow look right and work on a phone and on a laptop. | Tasks 3, 4 |
| Q2 | No placeholder text or stand-in photos when the site is delivered. | Tasks 7, 10 |
| Q3 | Every link and button does something. | Tasks 3, 7 |
| Q4 | The preview runs on free hosting, a free database and free photo storage. | Task 6 |
| Q5 | The same look everywhere: colours, fonts, buttons and cards come from one shared styles file. | Task 2 |

> **Recommendation, things the sheet does not ask for but a café website
> needs:**
> - A page title, description and preview image, so the link looks right when
>   shared on Telegram and shows up in Google.
> - Fast loading on mobile data. Most visitors will be on phones, so photos
>   must be resized for the web and not uploaded straight from a camera.
> - Usable with a keyboard and a screen reader: every photo has a description
>   and every button has a name.

## 8. How the work is split so nobody waits

| Shared point | Owner | Rule |
| --- | --- | --- |
| Project structure and shared styles | Eyob | Nobody edits the shared styles or the homepage file without asking Eyob. |
| Menu and product data shape | Eyob and Imran | Agreed once (section 6). Eyob builds on a made-up list; Imran's API returns the same shape. |
| Content and photos | Abela | Delivered in one folder. Developers use placeholders until then. |
| Deploy | Imran | Everyone merges before the deploy day. |
| Testing and client feedback | Abela | Each issue goes to that section's owner. |
| Final review | Fuad | Reviews everyone's finished work. |

Apart from these, nobody waits on anybody.

## 9. Dates

| Date in the sheet | What was due |
| --- | --- |
| Monday 7 December | Starter project split up (task 2); data shape and backend approach agreed. |
| Thursday 10 December | Everyone's work merged. |
| Friday 11 December | First version online on Vercel; link sent to the client. |
| Wednesday 16 December | Client's changes fixed and redeployed. |

On 19 December the sheet shows task 2 as done and tasks 1 and 3–10 as "To do".

> **Recommendation:** these dates have passed. Set new ones, and set them
> from task 1: almost every "done when" in the sheet depends on the client's
> real content, and it has not arrived.

## 10. Everything that is still unclear

| # | Question | Who decides | Recommendation in short |
| --- | --- | --- | --- |
| 1 | Who owns the homepage information sections? | The team | Eyob; fix the other two tabs. (Section 4) |
| 2 | Keep a separate shop, or only order from the menu? | Abela with the client | Keep the shop as one section sharing the cart; drop it if there are very few products. (5.2) |
| 3 | How do customers pay? | Abela with the client | One fixed line at the end of the order message; the client picks the words. (5.2) |
| 4 | Which Telegram account receives orders? | Abela with the client | One business account with a public username; not a group or channel. (5.2) |
| 5 | What must an order say besides the items? | The team, then the client | Pickup or delivery, address for delivery, optional note. (5.2) |
| 6 | Does the café deliver? Minimum order, fee, order hours? | Abela with the client | Ask; remove delivery from the site if not. (5.1, 5.2) |
| 7 | How many branches? | Abela with the client | Built to show however many are listed; one today. (5.1) |
| 8 | Domain name? | Abela with the client | Agree before task 9; register in the client's name. (5.5) |
| 9 | How does the backend plug into the project? | Imran with Eyob | Same Next.js project, own folders. (5.3) |
| 10 | Which database and photo storage? | Imran | Ones that stay put when the site leaves Vercel. (5.3) |
| 11 | What exactly are the item fields? | Eyob and Imran | The table in section 6. |
| 12 | Who can log in to the admin page? | Imran with Abela | One staff account, one for us. (5.3) |
| 13 | English only, or Amharic too? | Abela with the client | English first; quote Amharic separately. (5.4) |
| 14 | Low-stock badges and grind choice in the shop? | Eyob with Abela | Remove the badge; keep grind only if real. (Section 3) |
| 15 | New dates? | The team | Reset, starting from when the content arrives. (Section 9) |
