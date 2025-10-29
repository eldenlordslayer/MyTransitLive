const fs = require('fs');
const path = require('path');

// Minimal 1x1 PNG (base64 encoded transparent pixel)
const minimalPNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

// Create assets directory if it doesn't exist
const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir);
}

// Create placeholder assets
fs.writeFileSync(path.join(assetsDir, 'icon.png'), minimalPNG);
fs.writeFileSync(path.join(assetsDir, 'splash.png'), minimalPNG);
fs.writeFileSync(path.join(assetsDir, 'adaptive-icon.png'), minimalPNG);

console.log('✓ Placeholder assets created successfully');
console.log('Note: These are minimal placeholders. Add proper assets for production.');
