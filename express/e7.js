// 7. Design a protected route /result that only logged-in students can access
// o Use session middleware to verify if the student is logged in.
// o If valid, show: &quot;Hi [name], your results are available!&quot;.
// o If not, return: &quot;Access denied: Please login to view results.&quot;
// o Add a /logout route to destroy the session and clear the cookie.


const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

const users = [
  { id: 1, username: 'student1', name: 'Alice', password: 'password1' },
  { id: 2, username: 'student2', name: 'Bob', password: 'password2' }
];

// Middleware to check if user is logged in
const authenticate = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).send('Access denied: Please login to view results.');
  }
  next();
};

// Login route
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).send('Invalid credentials');
  }

  req.session.userId = user.id;
  res.send(`Welcome ${user.name}!`);
});

// Protected /result route
app.get('/result', authenticate, (req, res) => {
  const user = users.find(u => u.id === req.session.userId);
  res.send(`Hi ${user.name}, your results are available!`);
});

// Logout route
app.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).send('Logout failed');
    }
    res.clearCookie('connect.sid');
    res.send('Successfully logged out');
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
