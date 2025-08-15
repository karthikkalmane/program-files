// 6. Create a student portal login system using Express.js
// o Create a /register route to add a student with a rollNo, name, and password.
// o Use express-session to store the session after successful login from /login.
// o On login, also set a cookie studentPortalAccess with the student&#39;s roll number and
// an expiry of 3 minutes.
// o Use middleware (cookie-parser and express-session) to manage cookies and
// sessions.

const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());
app.use(session({
  secret: 'student-secret',
  resave: false,
  saveUninitialized: false
}));

const students = [];

app.post('/register', (req, res) => {
  const { rollNo, name, password } = req.body;

  if (students.some(s => s.rollNo === rollNo)) {
    return res.status(400).send('Already registered');
  }

  students.push({ rollNo, name, password });
  res.send('Registered successfully');
});

app.post('/login', (req, res) => {
  const { rollNo, password } = req.body;

  const student = students.find(s => s.rollNo === rollNo && s.password === password);
  if (!student) return res.status(401).send('Invalid credentials');

  req.session.student = student;
  res.cookie('studentPortalAccess', rollNo, { maxAge: 3 * 60 * 1000 });
  res.send(`Welcome ${student.name}`);
});

app.get('/result', (req, res) => {
  if (!req.session.student) return res.status(401).send('Access denied: Please login');
  res.send(`Hi ${req.session.student.name}, your results are available!`);
});

app.get('/logout', (req, res) => {
  res.clearCookie('studentPortalAccess');
  req.session.destroy(() => {
    res.send('Logged out');
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
