import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, 'public');

const app = express();
const PORT = process.env.PORT || 3000;

async function sendHtmlPage(fileName, res) {
  try {
    const filePath = path.join(publicDir, fileName);
    const html = await readFile(filePath, 'utf8');
    res.status(200).type('html').send(html);
  } catch (err) {
    console.error(`Error reading ${fileName}:`, err.message);
    res.status(500).type('html').send('<h1>500 - Internal Server Error</h1>');
  }
}

app.get('/', (req, res) => sendHtmlPage('index.html', res));
app.get('/about', (req, res) => sendHtmlPage('about.html', res));
app.get('/contact', (req, res) => sendHtmlPage('contact.html', res));

// Unknown routes
app.use((req, res) => {
  res
    .status(404)
    .type('html')
    .send('<!doctype html><html><body style="font-family:Segoe UI,sans-serif;padding:40px;text-align:center;"><h1>404 - Page not found</h1><p>The requested route does not exist.</p><a href="/">Go back Home</a></body></html>');
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
