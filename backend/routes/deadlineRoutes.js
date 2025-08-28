const express = require('express');
const router = express.Router();
const {
  getUpcomingDeadlines,
  getAllDeadlines,
  createDeadline,
  updateDeadline,
  deleteDeadline,
  completeDeadline,
  getOverdueDeadlines
} = require('../controllers/deadlineController');

// Correctly import the 'protect' function from the middleware
const { protect } = require('../middleware/authMiddleware');

// Apply the 'protect' middleware to all routes in this file
router.use(protect);

// --- The rest of your routes file is correct ---

// Specific routes must come before general routes
router.get('/upcoming', getUpcomingDeadlines);
router.get('/overdue', getOverdueDeadlines);

// General routes for getting all and creating
router.route('/')
  .get(getAllDeadlines)
  .post(createDeadline);

// Routes for a specific deadline by ID
router.route('/:id')
  .put(updateDeadline)
  .delete(deleteDeadline);

// Route for marking a specific deadline as complete
router.put('/:id/complete', completeDeadline);

module.exports = router;