const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, 'apps', 'mobile-app', 'assets');

if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// 1x1 transparent PNG Base64
const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const buffer = Buffer.from(pngBase64, 'base64');

const files = ['icon.png', 'adaptive-icon.png', 'splash.png', 'favicon.png'];

files.forEach(file => {
  fs.writeFileSync(path.join(assetsDir, file), buffer);
  console.log(`Created asset: ${file}`);
});
