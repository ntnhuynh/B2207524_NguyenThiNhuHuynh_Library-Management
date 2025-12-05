const express = require('express');
const router = express.Router();

const { auth, adminAuth } = require('../middlewares/authMiddleware.js');
const {
  getAllPublishers,
  getPublisherById,
  createPublisher,
  updatePublisher,
  deletePublisher
} = require('../controllers/publisherController.js');

router.get('/', getAllPublishers);

router.get('/:id', getPublisherById);

router.post('/', auth, adminAuth, createPublisher);

router.put('/:id', auth, adminAuth, updatePublisher);

router.delete('/:id', auth, adminAuth, deletePublisher);

module.exports = router;
