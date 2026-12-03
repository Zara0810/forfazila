# A Little Birthday Surprise

Single-page, vanilla HTML/CSS/JS birthday gift. Open `index.html` (or host the folder on GitHub Pages / Netlify — iPhones need it served over https for the best audio support).

## 1. Personalize (top of `js/script.js`)
Name, birthday message, 10+ notes, final letter, song title/artist, photo path — all in the `CONFIG` object.

## 2. Add your assets
| File | What |
|---|---|
| `assets/birthday-sticker.png` | Already included: your photo + hat, cut out from the scrapbook image |
| `assets/balloons/*.png` | Already included: left & right balloon clusters from the same image |
| `assets/music.mp3` | Your song (keep it under ~5 MB) |

Until they exist, a placeholder sticker shows and the player simply stays silent. The envelope, bottle, balloons and hat are drawn with CSS/SVG, so no other images are needed (`envelope.png`, `balloons/`, `illustrations/` are optional spots for your own art).

## 3. Make the sticker (keeps the real face, no AI face)
```bash
pip install "rembg[cli]"
rembg i birthday-photo.jpg assets/birthday-sticker.png
```
Or use remove.bg / Photoshop "Remove Background" / iPhone "Lift subject". Crop to the head, don't sharpen the photo — the vintage blur is part of the charm.
The white outline, shadow and blue polka-dot hat are added by the site. Tune the hat in `css/style.css` (`.hat` → `width`, `left`, `top`). If your PNG already has an outline or hat, set `cssOutline` / `hatOverlay` to `false`.

## Notes
- Music starts only after the envelope is tapped (iOS Safari blocks autoplay).
- Respects `prefers-reduced-motion`. Esc closes the note popup.
