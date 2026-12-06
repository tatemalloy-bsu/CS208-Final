var express = require('express');
var router = express.Router();



/* Function to clean input text to prevent XSS attacks. */
function clean(text) {
  return String(text || '').replace(/<[^>]*>/g, '').trim();
}


/* GET home page. */
router.get('/', function (req, res) {
  res.render('index', { title: 'Home' });
});


/* GET about page. */
router.get('/about', function (req, res) {
  res.render('about', { title: 'About Us' });
});


/* GET menu page. */
router.get('/menu', function (req, res) {
  res.render('menu', { title: 'Menu' });
});

/* GET comments page. */
router.get('/comments', function (req, res) {
  const PAGE_SIZE = 10;
  const requestedPage = Math.max(1, parseInt(req.query.page) || 1);

  req.db.query('SELECT COUNT(*) AS total FROM comments;', (err, countRows) => {
    if (err) {
      console.error('Error counting comments:', err);
      return res.status(500).send('Sorry, comments could not be loaded right now.');
    }
    const totalPages = Math.max(1, Math.ceil(countRows[0].total / PAGE_SIZE));
    const page = Math.min(requestedPage, totalPages);
    const offset = (page - 1) * PAGE_SIZE;

    req.db.query('SELECT * FROM comments ORDER BY id DESC LIMIT ? OFFSET ?;', [PAGE_SIZE, offset], (err, results) => {
      if (err) {
        console.error('Error loading comments:', err);
        return res.status(500).send('Sorry, comments could not be loaded right now.');
      }
      res.render('comments', { title: 'Comments', comments: results, page: page, totalPages: totalPages });
    });
  });
});


/* POST comment submission. */
router.post('/comments', function (req, res) {
  const body = req.body || {};
  const name = clean(body.name);
  const message = clean(body.message);

  if (!name || !message) {
    return res.status(400).json({ error: 'Please enter your name and a comment.' });
  }
  if (name.length > 50) {
    return res.status(400).json({ error: 'Your name can be up to 50 characters.' });
  }
  if (message.length > 500) {
    return res.status(400).json({ error: 'Comments can be up to 500 characters.' });
  }

  req.db.query('INSERT INTO comments (name, message) VALUES (?, ?);', [name, message], (err) => {
    if (err) {
      console.error('Error saving comment:', err);
      return res.status(500).json({ error: 'Your comment could not be saved. Please try again later.' });
    }
    res.status(201).json({ ok: true });
  });
});


module.exports = router;