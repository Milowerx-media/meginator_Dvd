# Faster barcode scanning (optional)

The app normally looks barcodes up through a free public relay, which is shared by lots of people and is often slow or busy. Your own relay is free, takes about 5 minutes to set up, and answers in well under a second.

## Set it up on Cloudflare (free)

1. Make a free account at https://dash.cloudflare.com/sign-up
2. In the dashboard, open **Workers & Pages** and choose **Create** → **Create Worker**.
3. Name it something like `dvd-relay` and tap **Deploy**.
4. Tap **Edit code**, delete everything in the editor, and paste in the contents of [`worker.js`](worker.js). Tap **Deploy** again.
5. Copy the worker's address. It looks like `https://dvd-relay.YOUR-NAME.workers.dev`.
6. In the app, open **Settings → Extras → Faster barcode scanning**, paste the address and tap **Save**.

To check it works, open `https://dvd-relay.YOUR-NAME.workers.dev/?upc=786936215595` in a browser. You should see a result for Finding Nemo.

## Good to know

- Cloudflare's free plan allows 100,000 requests a day, far more than any DVD collection needs.
- The barcode database (UPCitemdb) still has its own free daily limit of about 100 lookups. Your relay remembers every answer for 30 days, so re-scanning is free.
- Fans who use the app can each set up their own relay, or keep using the free one.
