# Wedding site

A single static page for guests, in Italian. Clean ivory design with decoration borrowed from an illuminated manuscript (ivy vines with gold trefoils, an interlaced-squares ornament). It opens as a green velvet book tied with a silver cord: scrolling unties it and opens the cover onto the decorated first page. Then: countdown, schedule of the day, venues, gifts (with copyable IBAN), RSVP and FAQ.

No build step, no dependencies: just `index.html`, `styles.css`, `app.js` and `content.js`.

## Edit the content

Everything guests read lives in **`content.js`**: names, date, timeline, venues, bank details, RSVP contacts, FAQ.
Set any optional block (`registry`, `rsvp.formUrl`, `faq`, …) to `null` or remove it to hide it.

Colours and fonts are CSS variables at the top of `styles.css`.

## Preview locally

```powershell
python -m http.server 5173
```

Then open http://localhost:5173.

## Publish

Any static host works. Two free options:

- **Netlify Drop**: drag the folder onto https://app.netlify.com/drop.
- **GitHub Pages**: push this repo, then *Settings → Pages → Deploy from branch → main / root*.
