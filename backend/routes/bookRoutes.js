const express = require('express');
const router = express.Router();

const { auth, adminAuth } = require('../middlewares/authMiddleware.js');
const upload = require('../config/multer.js'); 

const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController.js');


router.get('/', getAllBooks);


router.get('/:id', getBookById);


router.post('/', auth, adminAuth, upload.single('image'), createBook);


router.put('/:id', auth, upload.single('image'), adminAuth, updateBook);

router.delete('/:id', auth, adminAuth, deleteBook);

module.exports = router;
