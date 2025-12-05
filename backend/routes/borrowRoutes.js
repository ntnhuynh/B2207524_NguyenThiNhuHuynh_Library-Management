const express = require('express');
const router = express.Router();

const { auth, adminAuth } = require('../middlewares/authMiddleware.js');
const {
  getAllBorrowRequests,
  getReaderBorrowHistory,
  createBorrowRequest,
  updateBorrowRequest,
  getPenaltyStatistics,
  getOverdueReturns,
  getCurrentOverdueBooks,     
  getLibraryStatistics        
} = require('../controllers/borrowController.js');

router.get('/admin/requests', auth, adminAuth, getAllBorrowRequests);

router.put('/admin/requests/:id', auth, adminAuth, updateBorrowRequest);

router.get('/admin/penalty-statistics', auth, adminAuth, getPenaltyStatistics);

router.get('/admin/overdue-returns', auth, adminAuth, getOverdueReturns);

router.get('/admin/current-overdue', auth, adminAuth, getCurrentOverdueBooks);

router.get('/admin/library-statistics', auth, adminAuth, getLibraryStatistics);

router.get('/history', auth, getReaderBorrowHistory);

router.post('/request', auth, createBorrowRequest);

module.exports = router;