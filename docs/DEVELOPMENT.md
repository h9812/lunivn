# Development Guide

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run in Development Mode

```bash
npm start
```

Or with development tools:

```bash
npm run dev
```

## Project Structure

```
lunivn/
├── src/
│   ├── main.js              # Electron main process
│   ├── preload.js           # Preload script for security
│   ├── renderer.js          # Renderer process (app logic)
│   ├── index.html           # Main HTML file
│   ├── styles/
│   │   └── main.css         # Application styles
│   └── utils/
│       ├── lunarCalendar.js # Lunar calendar algorithm
│       └── i18n.js          # Internationalization
├── assets/                  # Application icons and images
├── docs/                    # Documentation
├── dist/                    # Build output (generated)
├── package.json
└── README.md
```

## Key Components

### Main Process (`src/main.js`)

Handles:
- Window creation and management
- Application lifecycle
- System integration

### Renderer Process (`src/renderer.js`)

Handles:
- UI rendering
- User interactions
- Calendar calculations
- Language switching

### Lunar Calendar (`src/utils/lunarCalendar.js`)

Implements:
- Solar to Lunar conversion
- Lunar to Solar conversion
- Julian Day Number calculations
- New moon calculations

### Internationalization (`src/utils/i18n.js`)

Provides:
- Translation management
- Language switching
- Locale-specific formatting

## Building

### Build for Current Platform

```bash
npm run build
```

### Build for Specific Platforms

```bash
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux
```

## Styling

The application uses a VSCode-inspired theme with CSS custom properties for easy customization. Key variables are defined in `src/styles/main.css`:

- `--bg-primary`: Main background color
- `--bg-secondary`: Secondary background color
- `--text-primary`: Primary text color
- `--accent-color`: Accent/highlight color
- etc.

## Adding New Languages

1. Add translations to `src/utils/i18n.js`:

```javascript
const translations = {
  en: { /* English translations */ },
  vi: { /* Vietnamese translations */ },
  newLang: { /* New language translations */ }
};
```

2. Add language option to the select element in `src/index.html`:

```html
<option value="newLang">New Language</option>
```

## Testing

Manual testing checklist:
- [ ] Calendar displays correctly for current month
- [ ] Navigation (previous/next month/year) works
- [ ] "Today" button returns to current date
- [ ] Jump to date dialog works for solar dates
- [ ] Jump to date dialog works for lunar dates
- [ ] Leap month handling works correctly
- [ ] Language switching works
- [ ] Today's date is highlighted
- [ ] Lunar dates display correctly

## Debugging

To open DevTools in the application, add this line in `src/main.js`:

```javascript
mainWindow.webContents.openDevTools();
```

## Performance

The application is designed to be lightweight and performant:
- Minimal dependencies
- Efficient calendar calculations
- No external API calls
- Local storage for preferences

## Contributing

When contributing to this project:
1. Use English for all code and comments
2. Follow the existing code style
3. Test thoroughly before submitting
4. Update documentation as needed
