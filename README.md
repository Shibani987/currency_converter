# Currency Converter

A simple currency converter built with HTML, CSS, and JavaScript. It converts amounts between popular currencies using live exchange rates when available, and fallback rates when the API cannot be reached.

## Features

- Convert between multiple currencies
- Swap source and target currencies
- Live exchange rate update using an API
- Offline fallback rates
- Responsive design for mobile and desktop

## Files

- `index.html` - Main page structure
- `style.css` - App styling and responsive layout
- `script.js` - Currency conversion logic and API handling

## How to Run

Open `index.html` in any browser.

No installation or build step is required.

## API

The app uses:

```text
https://open.er-api.com/v6/latest/USD
```

If the API request fails, the app automatically uses fallback exchange rates from `script.js`.
