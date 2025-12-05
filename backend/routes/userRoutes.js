const express = require('express');
const router = express.Router();

const { auth, adminAuth } = require('../middlewares/authMiddleware.js');
const {
  getAllReaders,
  getReaderById,
  deleteReader,
  updateProfile,
  getProfile
} = require('../controllers/userController');

router.get('/', auth, adminAuth, getAllReaders);

router.get('/:id', auth, adminAuth, getReaderById);

router.delete('/:id', auth, adminAuth, deleteReader);

router.put('/profile', auth, updateProfile);

router.get('/profile', auth, getProfile);

module.exports = router;
