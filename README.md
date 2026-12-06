# The Megan Milo DVD Emporium

A browser app for cataloging a DVD collection. Scan a barcode, snap a photo of the cover, or type a title, and the movie lands on the shelf with its poster, cast, details and trivia.

Made by [The Megan Milo](https://www.youtube.com/@themeganmilo) on YouTube.

Live at: https://milowerx-media.github.io/meginator_Dvd/

## Features

- **Make it yours:** the first screen asks whose Emporium it is, so anyone can use the link and see their own name at the top. Change it anytime in Settings.
- **Simple layout:** your shelf comes first, with trending movies and stars of the week underneath, and tabs at the bottom for Shelf, + Add and Settings.
- **Fun to use:** a theater-marquee sign with chasing lights, DVD cases standing on wooden shelves, a disc that slides out when you open a movie, confetti when you add one, badges to earn, "Did you know?" facts from your own collection, and an Admit One ticket for movie night.
- **Actor pages:** tap anyone in a movie's cast (or a Star of the week) to see their photo, birthday, a Wikipedia write-up with a link to the full article, and their best-known movies.
- **Full movie pages:** tap any movie anywhere to see the year, cast, awards (from Wikidata), trivia and trailer, then add it with I have it, Watched it or Want it.

- **Browse by mood:** tap Date night, Love stories, Disaster, Scary, Holiday, 80s classics and more, or type something like "disaster movies" or "date night", to get a list of popular picks.
- **Search as you type:** start typing a title and posters pop up; tap one to add it. No barcode needed.
- **Add movies three ways:** live barcode scanning with the phone camera (or a barcode photo, or typing the numbers), reading the title off a cover photo, or typing a title.
- **Video games (optional):** turn on in Settings, then switch Adding to Games to catalog Xbox, PlayStation and Switch games, with cover art, screenshots, platform, ratings and trailers from RAWG. Game barcodes are recognized automatically. Needs a free RAWG key (rawg.io/apidocs); the app asks for it the first time.
- **Movies and TV box sets:** TV series DVDs (like complete-season sets) are found and cataloged too.
- **Real posters and photos** from TMDB, with backdrops and cast headshots.
- **Fresh every visit:** each movie shows a different alternate poster each time the app opens, and the header rotates through big stills from the collection.
- **Movie night picker:** choose a mood and how much time you have, then spin for a pick from your own shelf.
- **My rating and review:** 1 to 5 stars and a written review for each movie, with a "Meg's top 10" row on the main page.
- **Trailers:** watch a movie's trailer right inside the app.
- **First-run tutorial:** walks through installing, the TMDB key, adding DVDs and the main features. Replay it from Settings & backup.
- **Install as an app:** add it to the home screen. It opens full-screen and still shows the collection with no signal.
- **Trending this week and Stars of the week:** the main page shows trending movie posters and popular actors, reshuffled every visit. Tap a star to see their best-known movies, or tap a poster to add it to the shelf.
- **Poster gallery:** browse every poster for a movie and pin a favorite.
- **Trivia** pulled from the movie's Wikipedia article (production, casting, filming, box office).
- **Open on IMDb** link for every movie.
- **I have it / Watched:** mark each movie as owned, watched, or both. From Trending and Stars she can add a movie as "I have it", "Watched it, don't own it" or "Want it".
- Search, genre filter, a Show filter (I have it, don't have it yet, watched, not watched), sorting, favorites, notes and a "Surprise me" random pick.
- **Backup:** export and import the collection as a JSON file.

## Setup

1. Turn on GitHub Pages: **Settings → Pages → Deploy from a branch → main → / (root)**.
2. The first time the app opens, it asks for a free TMDB key:
   - Make a free account at https://www.themoviedb.org/signup
   - Go to https://www.themoviedb.org/settings/api and request a key (choose "Personal" use)
   - Paste the **API Key** into the welcome screen

The key is saved in that browser only, so it's a one-time step per phone or computer.

## Good to know

- The collection is saved in the browser. Use **Settings & backup → Export backup** now and then, and **Import backup** to move it to another device.
- Barcode lookups can be slow because they go through a shared free relay. For fast scanning, set up your own free relay in about 5 minutes: see [relay/README.md](relay/README.md).
- Barcode lookups use the free UPCitemdb service, which has a daily limit and doesn't know every DVD. If a barcode isn't found, type the title instead.
- Cover reading works best on clear title text. You always pick the right movie from a list of matches.

## Files

- `index.html`: the whole app
- `manifest.json`, `sw.js`, `icon-*.png`: let it install as an app and work offline
- `relay/`: optional Cloudflare Worker for fast barcode lookups
- `.nojekyll`: tells GitHub Pages to serve the files as-is

## Credits

Movie details, posters and photos from [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB. Game data and images from [RAWG](https://rawg.io/). Trivia from [Wikipedia](https://en.wikipedia.org/) (CC BY-SA). Barcode lookups by [UPCitemdb](https://www.upcitemdb.com/). Barcode scanning by [barcode-detector](https://github.com/Sec-ant/barcode-detector) and [ZXing](https://github.com/zxing-js/library), cover reading by [Tesseract.js](https://github.com/naptha/tesseract.js).
