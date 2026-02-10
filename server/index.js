const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Setup
const db = new Database('blog.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    date DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// API Routes
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    try {
        const stmt = db.prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)');
        stmt.run(name, email, message);

        // In a real app, you might render a success page or redirect
        // For now, let's redirect back to contact with a query param
        res.redirect('/contact/?success=true');
    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
});

// Admin Route (Basic Auth hardcoded for demo)
// In production, use real auth!
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'password';

app.get('/admin/messages', (req, res) => {
    const auth = { login: ADMIN_USER, password: ADMIN_PASS };
    const b64auth = (req.headers.authorization || '').split(' ')[1] || '';
    const [login, password] = Buffer.from(b64auth, 'base64').toString().split(':');

    if (login && password && login === auth.login && password === auth.password) {
        const messages = db.prepare('SELECT * FROM messages ORDER BY date DESC').all();

        let html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Admin - Messages</title>
        <style>
          body { font-family: system-ui, sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; }
          table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
          th, td { text-align: left; padding: 0.5rem; border-bottom: 1px solid #ddd; }
          th { background: #f4f4f4; }
          tr:hover { background: #f9f9f9; }
        </style>
      </head>
      <body>
        <h1>Messages</h1>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            ${messages.map(msg => `
              <tr>
                <td>${new Date(msg.date).toLocaleString()}</td>
                <td>${msg.name}</td>
                <td>${msg.email}</td>
                <td>${msg.message}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <p><a href="/">Back to Site</a></p>
      </body>
      </html>
    `;
        res.send(html);
        return;
    }

    res.set('WWW-Authenticate', 'Basic realm="401"');
    res.status(401).send('Authentication required.');
});

// Serve static files from Eleventy output
app.use(express.static(path.join(__dirname, '../_site')));

// Fallback for 404s (handled by Eleventy build usually, but good to have)
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '../_site/404.html'));
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
