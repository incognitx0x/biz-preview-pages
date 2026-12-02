# biz-preview-pages

Fast, mobile-first, zero-dependency landing page & WhatsApp lead-capture template designed for **live client previews** on GitHub Pages.

## Features
- Loads niche presets (`?demo=clinic`, `?demo=coaching`, `?demo=gym`, `?demo=agency`) or safe URL overrides (`?name=...&city=...&wa=...`)
- Instant **WhatsApp prefilled booking/inquiry** buttons + interactive callback modal/form
- Zero external CSS/JS dependencies (loads fast on mobile networks)
- Safe DOM text rendering (`textContent` only)
- Includes `scripts/new_demo.py` to generate dedicated client config files in seconds

## Local Test

```bash
python3 -m unittest discover -s tests -v
```
