// 8. Build a course enrollment route /courses with GET and POST
// o Use GET /courses to return a list of available courses (only if logged in).
// o Use POST /courses to enroll the logged-in student into a course.
// o On successful enrollment, create a cookie named lastEnrolledCourse (valid for 2
// mins).

const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(session({
  secret: 'secret',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 2 * 60 * 1000 } // 2 minutes session maxAge
}));

// Sample data
const courses = [
  { id: 1, name: 'CS Basics' },
  { id: 2, name: 'JavaScript' },
  { id: 3, name: 'Data Structures' }
];

const users = [
  { id: 1, username: 'student1', password: 'pass1', enrolled: [] },
  { id: 2, username: 'student2', password: 'pass2', enrolled: [] }
];

// Auth middleware
const auth = (req, res, next) => {
  const user = users.find(u => u.id === req.session.userId);
  if (!user) {
    return res.status(401).json({ error: 'Not logged in' });
  }
  req.user = user;
  next();
};

// Login route
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  req.session.userId = user.id;
  res.json({ message: 'Login successful' });
});

// Logout route
app.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out' });
  });
});

// GET /courses - list courses + enrolled courses for logged in user
app.get('/courses', auth, (req, res) => {
  res.json({
    availableCourses: courses,
    enrolledCourses: req.user.enrolled.map(id => courses.find(c => c.id === id))
  });
});

// POST /courses - enroll logged in user into course
app.post('/courses', auth, (req, res) => {
  const id = parseInt(req.body.courseId);
  const course = courses.find(c => c.id === id);
  if (!course) return res.status(404).json({ error: 'Course not found' });

  if (req.user.enrolled.includes(id)) {
    return res.status(400).json({ error: 'Already enrolled' });
  }

  req.user.enrolled.push(id);
  // Set cookie with course name, expires in 2 minutes
  res.cookie('lastEnrolledCourse', course.name, { maxAge: 2 * 60 * 1000, httpOnly: true });
  res.json({ message: `Enrolled in ${course.name}` });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3001');
});