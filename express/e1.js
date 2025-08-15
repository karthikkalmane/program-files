// 1. Develop a basic Express.js application that simulates a simple user management system.
// The application should define a /users route that allows interaction through different
// HTTP methods. Begin by initializing an in-memory array to hold user objects, where each
// object includes three properties: id, name, and email. Implement functionality to return all
// users using the GET method on /users. Allow new users to be added via the POST method
// to the same route. Each new user should receive a unique ID that increments sequentially.
// Additionally, implement the DELETE method on /users/:id to remove a specific user by
// ID. Ensure that the application uses express.json() middleware to parse incoming JSON
// request bodies, and return appropriate JSON responses for each action. Include basic
// error handling to display a clear message when attempting to delete a user that does not
// exist.

const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

let users = [];
let currentId = 1;

app.get('/users', (req, res) => {
  res.json(users);
});

app.post('/users', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }

  const newUser = {
    id: currentId++,
    name,
    email,
  };

  users.push(newUser);

  res.status(201).json({
    message: 'User added successfully',
    user: newUser,
  });
});

app.delete('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const index = users.findIndex(user => user.id === userId);

  if (index !== -1) {
    const deletedUser = users.splice(index, 1);
    res.json({ message: 'User deleted', user: deletedUser[0] });
  } else {
    res.status(404).json({ message: `User with ID ${userId} not found` });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
