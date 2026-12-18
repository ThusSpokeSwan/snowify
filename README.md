# Screen Snow

A lightweight Chrome extension (Manifest V3) that adds controllable falling snow to any webpage using an HTML5 `<canvas>` overlay.

![Demo](demo.png)

## Features

* **60 FPS Canvas Animation**: Renders swaying snowflakes with randomized size, speed, and opacity.
* **Click-Through Overlay**: Uses `pointer-events: none` so clicks, scrolling, and text selection pass straight through to the page.
* **Minimalistic Density Slider**: Adjust snow levels from 0% to 100% in real time across all open tabs.
* **Low Resource Usage**: Automatically pauses the animation loop on background tabs and stops rendering completely at 0%.
* **Zero Dependencies**: Built with vanilla JavaScript, HTML, and CSS.

## Installation

1. Clone this repository or download it as a ZIP file:
   ```bash
   git clone [https://github.com/ThusSpokeSwan/screen-snow.git](https://github.com/ThusSpokeSwan/screen-snow.git)
   ```
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the cloned project folder.
5. Pin the extension to your toolbar, refresh any webpage, and click the icon to adjust the snow level.

## Project Structure

```text
screen-snow/
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   └── icon128.png
├── demo.png
├── snow.js
├── manifest.json
├── popup.html
├── popup.js
└── README.md
```

## License

MIT