# Wayfind

A minimal Chrome extension for checking directions to a location without leaving what you're doing. Click the toolbar icon, type a destination, and Google Maps opens in a new tab — already showing the route from your saved starting point.

---

## How it works

Wayfind uses a URL template with a `{destination}` placeholder. When you submit a location, the extension substitutes your input into the template and opens the resulting URL in a new tab.

For Google Maps directions from a fixed origin:

```
https://www.google.com/maps/dir/YOUR+STARTING+ADDRESS/{destination}
```

For example, if you live near Penn Station, New York:

```
https://www.google.com/maps/dir/Penn+Station,+New+York,+NY/{destination}
```

Type `JFK Airport` and Wayfind opens Maps with directions from Penn Station to JFK Airport.

The template is **saved automatically** between sessions. Only the destination field is cleared on close, so the popup is always ready for a new query.

---

## Installation

Wayfind is not listed on the Chrome Web Store. Install it manually as an unpacked extension:

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** using the toggle in the top-right corner
4. Click **Load unpacked** and select the `search-extension` folder
5. The Wayfind compass icon will appear in your toolbar (pin it for quick access)

---

## Setup

1. Click the Wayfind icon to open the popup
2. Paste your route template into the **Route template** field — include `{destination}` where the destination should go
3. The template saves automatically; you only need to do this once

## Usage

1. Click the toolbar icon (or assign a keyboard shortcut in `chrome://extensions/shortcuts`)
2. The **Destination** field is focused automatically
3. Type a location and press **Enter** or click **Get directions**
4. Maps opens in a new tab; the popup closes and clears the destination field

---

## Permissions

| Permission | Why |
|---|---|
| `storage` | Saves the route template between sessions |
| `tabs` | Opens the directions URL in a new tab |

No data leaves your browser. The extension makes no network requests of its own.

---

## License

MIT
