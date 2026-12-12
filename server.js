
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Store books temporarily
let books = [];

// Home route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Get all books
app.get('/api/books', (req, res) => {
    res.json(books);
});

// Add a new book
app.post('/api/books', (req, res) => {
    const { title, author, category } = req.body;

    if (!title || !author || !category) {
        return res.status(400).json({
            message: 'All fields are required.'
        });
    }

    const newBook = {
        id: Date.now(),
        title: title.trim(),
        author: author.trim(),
        category: category.trim()
    };

    books.push(newBook);

    res.status(201).json({
        message: 'Book added successfully!',
        book: newBook
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
