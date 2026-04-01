import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve the builder UI
app.use(express.static(path.join(__dirname, 'public')));

// health check — Render pings this to keep service alive
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// fallback — always serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Mail Template Generator running on port ${PORT}`);
});