# biz-preview-pages

Accessible, mobile-first business booking & service preview templates built with `frontend-design` and `web-design-guidelines` craft for instant GitHub Pages deployment.

## Features
- Editorial typography (`Fraunces` + `Plus Jakarta Sans`), ruled service ledger, and 4 domain-specific palettes (`clinic`, `coaching`, `gym`, `agency`)
- Interactive URL-synced preset switcher (`?demo=clinic`, `?demo=coaching`, `?demo=gym`, `?demo=agency`) plus safe query parameter overrides (`?name=...&city=...&wa=...`)
- Accessible inquiry slip with `aria-live` inline validation, keyboard focus rings, `prefers-reduced-motion` support, and mobile sticky action bar
- One-tap phone copy button and pre-filled WhatsApp booking links

## Run Tests

```bash
python3 -m unittest discover -s tests -v
```
