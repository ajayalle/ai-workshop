# MAP Bookstore walkthrough

[Open the configured hosted demo](https://ai-workshop-beige.vercel.app) or open `index.html` locally. Hosting availability is separate from automated deployment status.

1. Browse the featured books and bestsellers.
2. Search for Atomic Habits, or select the Fiction category. Exact category search excludes non-fiction.
3. Add the same book twice and check quantity and total in the cart. Remove it to verify the empty-cart state.
4. Try the demonstration checkout; it processes no payment.
5. Use Tab and Enter or Space to activate category cards.
6. The newsletter form is a local demonstration only; do not enter real contact information for a demo.

Run `node --test tests/bookstore.test.cjs` for repeatable regression checks. The catalog and marketing statistics are illustrative. This walkthrough describes the implemented interface; no screenshot or video has been fabricated.
