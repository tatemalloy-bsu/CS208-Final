var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function (req, res) {
  res.render('index', { title: 'Home' });
});

/* POST create todo. */
router.post('/create', function (req, res, next) {
    const { task } = req.body;
    try {
      req.db.query('INSERT INTO todos (task) VALUES (?);', [task], (err, results) => {
        if (err) {
          console.error('Error adding todo:', err);
          return res.status(500).send('Error adding todo');
        }
        console.log('Todo added successfully:', results);
        // Redirect to the home page after adding
        res.redirect('/');
      });
    } catch (error) {
      console.error('Error adding todo:', error);
      res.status(500).send('Error adding todo');
    }
});

/* POST delete todo. */
router.post('/delete', function (req, res, next) {
    const { id } = req.body;
    try {
      req.db.query('DELETE FROM todos WHERE id = ?;', [id], (err, results) => {
        if (err) {
          console.error('Error deleting todo:', err);
          return res.status(500).send('Error deleting todo');
        }
        console.log('Todo deleted successfully:', results);
        // Redirect to the home page after deletion
        res.redirect('/');
    });
    }catch (error) {
        console.error('Error deleting todo:', error);
        res.status(500).send('Error deleting todo:');
    }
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
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const offset = (page - 1) * 10;

  req.db.query('SELECT COUNT(*) AS total FROM comments;', (err, countRows) => {
    if (err) {
      console.error('Error counting comments:', err);
      return res.status(500).send('Sorry, comments could not be loaded right now.');
    }
    const totalPages = Math.max(1, Math.ceil(countRows[0].total / 10));

    req.db.query('SELECT * FROM comments ORDER BY id DESC LIMIT 10 OFFSET ?;', [offset], (err, results) => {
      if (err) {
        console.error('Error loading comments:', err);
        return res.status(500).send('Sorry, comments could not be loaded right now.');
      }
      res.render('comments', { title: 'Comments', comments: results, page: page, totalPages: totalPages });
    });
  });
});





/* Function to clean input text to prevent XSS attacks. */
function clean(text) {
  return String(text || '').replace(/<[^>]*>/g, '').trim();
}


/* POST comment submission. */
router.post('/comments', function (req, res) {
  const name = clean(req.body.name);
  const message = clean(req.body.message);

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