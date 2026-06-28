import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcPath = path.join(__dirname, 'src', 'assets', 'hero.png');
const dest192 = path.join(__dirname, 'public', 'icon-192.png');
const dest512 = path.join(__dirname, 'public', 'icon-512.png');

try {
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, dest192);
    fs.copyFileSync(srcPath, dest512);
    console.log("Successfully generated PWA PNG icons from hero.png!");
  } else {
    // Fallback: create a simple 1x1 transparent PNG if hero.png doesn't exist
    const emptyPngBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
    const buffer = Buffer.from(emptyPngBase64, 'base64');
    fs.writeFileSync(dest192, buffer);
    fs.writeFileSync(dest512, buffer);
    console.log("Created fallback PWA PNG icons!");
  }
} catch (err) {
  console.error("Error generating PWA icons:", err);
}
