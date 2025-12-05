const express = require('express');
const router = express.Router();

const { auth, adminAuth } = require('../middlewares/authMiddleware.js');

const {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
} = require('../controllers/authorController.js');

router.get('/', getAllAuthors);


router.get('/:id', getAuthorById);


router.post('/', auth, adminAuth, createAuthor);


router.put('/:id', auth, adminAuth, updateAuthor);


router.delete('/:id', auth, adminAuth, deleteAuthor);

module.exports = router;
