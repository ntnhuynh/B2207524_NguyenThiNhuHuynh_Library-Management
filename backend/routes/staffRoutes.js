const express = require('express');
const router = express.Router();

const { auth, adminAuth } = require('../middlewares/authMiddleware.js');
const {
  getAllStaff,
  getStaffById,
  createStaff,
  updateStaff,
  deleteStaff
} = require('../controllers/staffController.js');

router.use(auth, adminAuth);

router.get('/', getAllStaff);

router.post('/', createStaff);

router.get('/:id', getStaffById);

router.put('/:id', updateStaff);

router.delete('/:id', deleteStaff);

module.exports = router;
