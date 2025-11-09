const express = require('express');
const {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  updateBookHandler,
  deleteBookHandler,
} = require('./handler');

const app = express();
const PORT = 9000;

// Middleware untuk parsing JSON
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Bookshelf API',
    endpoints: {
      'POST /books': 'Menambah buku baru',
      'GET /books': 'Mendapatkan semua buku',
      'GET /books/:id': 'Mendapatkan detail buku',
      'PUT /books/:id': 'Mengubah data buku',
      'DELETE /books/:id': 'Menghapus buku',
    },
  });
});

// Routes
app.post('/books', addBookHandler);
app.get('/books', getAllBooksHandler);
app.get('/books/:bookId', getBookByIdHandler);
app.put('/books/:bookId', updateBookHandler);
app.delete('/books/:bookId', deleteBookHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server berjalan pada http://localhost:${PORT}`);
});
