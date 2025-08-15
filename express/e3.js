// 3. Design and implement an Express.js application to manage a list of books. Each book must
// have an id, title, and author. Initialize the application with at least two predefined books
// stored in an in-memory array. The application must support the following functionalities:
// a. The GET /books route should return the list of all books.
// b. The POST /books route should accept a new book&#39;s title and author in the request
// body, assign it a unique id, add it to the array, and return a confirmation message.
// c. The PUT /books/:id route should update an existing book’s title and/or author
// based on the id provided in the URL. Only the fields present in the request body
// should be updated. If the book is not found, return a 404 status with an appropriate
// message.
// d. The DELETE /books/:id route should remove a book by its id. If the book does not
// exist, return a 404 error. Otherwise, return a success message indicating which
// book was deleted.
// e. Ensure proper use of express.json() middleware and return all responses in plain
// text format using res.send().



const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

let books = [
  { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee" },
  { id: 2, title: "1984", author: "George Orwell" }
];

let nextId = 3;

app.get('/books', (req, res) => {
  if (books.length === 0) {
    return res.send("No books available.");
  }

  const response = books
    .map(book => `ID: ${book.id}, Title: ${book.title}, Author: ${book.author}`)
    .join('\n');
    
  res.send(response);
});

app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).send("Both title and author are required.");
  }

  const newBook = {
    id: nextId++,
    title,
    author
  };

  books.push(newBook);

  res.send(`Book added successfully: ID ${newBook.id}, Title: "${newBook.title}", Author: ${newBook.author}`);
});

app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author } = req.body;

  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).send("Book not found.");
  }

  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;

  res.send(`Book ID ${book.id} updated successfully.`);
});

app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === bookId);

  if (index === -1) {
    return res.status(404).send("Book not found.");
  }

  const deletedBook = books.splice(index, 1)[0];

  res.send(`Book deleted: ID ${deletedBook.id}, Title: "${deletedBook.title}"`);
});

app.listen(port, () => {
  console.log(`Book app running at http://localhost:${port}`);
});
