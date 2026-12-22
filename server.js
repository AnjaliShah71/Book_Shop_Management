const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '1456@Anjali',
    database: 'bookshop',
     allowPublicKeyRetrieval: true
});

db.connect(err => {
    if (err) console.error('Error connecting to MySQL:', err);
    else console.log('Connected to MySQL database!');
});

// Example API endpoint to get all books
app.get('/api/books', (req, res) => {
    db.query('SELECT * FROM books', (err, results) => {
        if (err) res.status(500).send(err);
        else res.json(results);
    });
});

// Example endpoint to add a book
app.post('/api/books', (req, res) => {
    const { name, auth, yearPub, price, qty } = req.body;
    db.query('INSERT INTO books (name, auth, yearPub, price, qty) VALUES (?, ?, ?, ?, ?)',
    [name, auth, yearPub, price, qty],
    (err, result) => {
        if (err) res.status(500).send(err);
        else res.send('Book added successfully');
    });
});

app.listen(3000, () => console.log('Backend server running on http://localhost:3000'));
