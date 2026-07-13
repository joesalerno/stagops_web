# Event media

Drop event images in this folder and name them to match `src/content/events.js`:

- `staghunt.jpg`
- `spring-offensive.jpg`
- `clawhammer.jpg`
- `midsummer-nightmare.jpg`
- `autumn-justice.jpg`
- `radiant-dawn.jpg`

The site uses a CSS fallback when an image is not present, so you can add images one at a time. To add an event, copy an event object in `src/content/events.js`, change its values, and add the matching image here. Files in `public` are referenced with a leading `/`, for example `/media/staghunt.jpg`.
