# Find Your Palette

A responsive art-history discovery site with an edge-to-edge, poster-inspired red-and-gold design and the supplied image of Jan Matejko’s *Stańczyk* on the cover. Visitors can take an eight-question, multi-select quiz about visual preferences, mood, materials, and learning style, or choose “I’m open to anything” for a surprise path. They can also skip the quiz and browse 18 movements directly. Each movement has its own detail view, representative artwork, a specific close-looking prompt for that artwork, a broader movement-wide looking tip, and a distinct recommended learning resource with an explanation of what it offers. Quiz results include three matches and a personalized eight-week beginner roadmap.

Artwork images are linked from Wikimedia Commons; each artwork detail includes a source link. If an external image cannot load, an original movement-inspired illustration is shown instead. The site itself is static and runs without an account or backend.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
