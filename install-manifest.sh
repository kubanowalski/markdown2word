#!/bin/bash

# Target directory for Word Add-ins on macOS
WEF_DIR="$HOME/Library/Containers/com.microsoft.Word/Data/Documents/wef"

# Ensure manifest exists
if [ ! -f "manifest.xml" ]; then
    echo "Error: manifest.xml not found in current directory."
    exit 1
fi

# Create directory if it doesn't exist
if [ ! -d "$WEF_DIR" ]; then
    echo "Creating Add-in directory: $WEF_DIR"
    mkdir -p "$WEF_DIR"
fi

# Copy manifest
cp "manifest.xml" "$WEF_DIR/markdown2word.xml"

echo "✅ Manifest installed successfully!"
echo "Location: $WEF_DIR/markdown2word.xml"
echo ""
echo "👉 Next steps:"
echo "1. Run 'npm run dev' if not already running."
echo "2. Restart Microsoft Word."
echo "3. Go to Insert (Wstawianie) -> Add-ins (Dodatki) -> My Add-ins (Moje dodatki)."
echo "4. Look for 'Markdown2Word' under 'Developer' or 'Shared Folder' tab."
echo "   (Click the arrow next to My Add-ins if needed)"
