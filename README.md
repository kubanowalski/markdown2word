# Markdown2Word

A Microsoft Word Add-in that allows you to paste markdown from your clipboard and convert it to beautifully formatted Word content.

## Features

✅ **Full Markdown Support:**
- Headers (h1-h6)
- Bold, italic, strikethrough text
- Ordered and unordered lists
- Tables with headers
- Code blocks and inline code
- Blockquotes
- Links
- Horizontal rules

✅ **Beautiful UI:**
- Modern glassmorphism design
- Smooth animations
- Dark mode aesthetic
- Responsive layout

✅ **Simple Workflow:**
1. Copy markdown text to clipboard
2. Click "Markdown2Word" button
3. Formatted content appears in your document

## Installation

### Prerequisites
- Node.js (v20.16.0 or higher)
- Microsoft Word (macOS, Windows, or Web)

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Generate development certificates:**
   ```bash
   npx office-addin-dev-certs install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Sideload the add-in in Word:**

   **On macOS:**
   - Open Word
   - Go to Insert → Add-ins → My Add-ins
   - Click "Upload My Add-in"
   - Select `manifest.xml` from the project root
   - The add-in will appear in the Home ribbon

   **On Windows:**
   - Follow similar steps as macOS
   - Or use: `npm start` to auto-sideload

   **On Word Online:**
   - Upload manifest.xml via Office 365 admin center

## Development

```bash
# Start dev server with hot reload
npm run dev

# Build for production
npm run build

# Start debugging
npm start

# Stop debugging
npm stop
```

The dev server runs on `https://localhost:3000`

## Usage

1. **Open the Add-in:**
   - Click the "Markdown2Word" button in the Home ribbon
   - The task pane will open on the right side

2. **Convert Markdown:**
   - Copy any markdown text to your clipboard
   - Click the "Markdown2Word" button in the task pane
   - The markdown will be converted and inserted at your cursor position

## Example Markdown

```markdown
# Heading 1

This is a paragraph with **bold** and *italic* text.

## Features List

- Item 1
- Item 2
  - Nested item

### Code Example

\`\`\`javascript
function hello() {
  console.log('Hello World');
}
\`\`\`

### Table

| Header 1 | Header 2 |
|----------|----------|
| Cell 1   | Cell 2   |
| Cell 3   | Cell 4   |
```

## Technology Stack

- **TypeScript** - Type-safe development
- **React** - Modern UI components
- **Office.js** - Word API integration
- **Marked** - Markdown parsing
- **Webpack** - Module bundling

## Project Structure

```
markdown-word/
├── src/
│   ├── markdown/
│   │   ├── parser.ts          # Markdown parser
│   │   ├── converter.ts       # OOXML converter
│   │   └── ooxml-builder.ts   # OOXML helpers
│   └── taskpane/
│       ├── components/
│       │   ├── App.tsx         # Main app component
│       │   └── MarkdownButton.tsx
│       ├── taskpane.tsx        # Entry point
│       ├── taskpane.html       # HTML template
│       └── taskpane.css        # Styles
├── manifest.xml               # Add-in manifest
├── package.json
├── tsconfig.json
└── webpack.config.js
```

## Troubleshooting

**Clipboard access denied:**
- Make sure you're using HTTPS (dev server uses https://localhost:3000)
- Click the button (clipboard API requires user interaction)

**Add-in not loading:**
- Clear Office cache: `npx office-addin-dev-settings clear`
- Restart Word
- Verify dev server is running

**Formatting doesn't look right:**
- Check that your markdown syntax is correct
- Some complex nested structures may need adjustment

## License

MIT

## Credits

Built with ❤️ using Microsoft Office Add-ins framework
