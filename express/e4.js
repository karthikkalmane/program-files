// 4. Design a feedback form for a travel website using Express
// o The form should collect name, email, and a description of an issue.
// o On submission, display the input using EJS.


const express = require('express');

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('feedback');
});

app.post('/submit', (req, res) => {
  const { name, email, issue } = req.body;
  res.render('result', { name, email, issue });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});