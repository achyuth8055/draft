const Deadline = require('../models/Deadline');

// @desc    Get upcoming deadlines for the logged-in user
// @route   GET /api/deadlines/upcoming
// @access  Private
exports.getUpcomingDeadlines = async (req, res) => {
  try {
    const today = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(today.getDate() + 30);

    const deadlines = await Deadline.find({
      userId: req.user.id,
      completed: false,
      dueDate: { $gte: today, $lte: thirtyDaysFromNow }
    })
    .sort({ dueDate: 1 })
    .limit(10);

    res.status(200).json({
      success: true,
      data: deadlines
    });
  } catch (error) {
    console.error('Error fetching upcoming deadlines:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Get all deadlines for the logged-in user
// @route   GET /api/deadlines
// @access  Private
exports.getAllDeadlines = async (req, res) => {
  try {
    const { completed, priority, subject } = req.query;
    const filter = { userId: req.user.id };

    if (completed !== undefined) {
      filter.completed = completed === 'true';
    }
    if (priority) {
      filter.priority = priority;
    }
    if (subject) {
      filter.subject = { $regex: subject, $options: 'i' };
    }

    const deadlines = await Deadline.find(filter)
      .sort({ dueDate: 1 });

    res.status(200).json({
      success: true,
      data: deadlines
    });
  } catch (error) {
    console.error('Error fetching deadlines:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Create a new deadline
// @route   POST /api/deadlines
// @access  Private
exports.createDeadline = async (req, res) => {
  try {
    const { title, description, subject, dueDate, priority, tags, topicId } = req.body;

    // Validation
    if (!title || !subject || !dueDate) {
      return res.status(400).json({
        success: false,
        error: 'Title, subject, and due date are required'
      });
    }

    const deadline = new Deadline({
      userId: req.user.id,
      title,
      description,
      subject,
      dueDate: new Date(dueDate),
      priority: priority || 'medium',
      tags: tags || [],
      topicId: topicId || null
    });

    await deadline.save();

    res.status(201).json({
      success: true,
      data: deadline
    });
  } catch (error) {
    console.error('Error creating deadline:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Update a deadline
// @route   PUT /api/deadlines/:id
// @access  Private
exports.updateDeadline = async (req, res) => {
  try {
    const deadline = await Deadline.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!deadline) {
      return res.status(404).json({
        success: false,
        error: 'Deadline not found'
      });
    }

    const updatedDeadline = await Deadline.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: updatedDeadline
    });
  } catch (error) {
    console.error('Error updating deadline:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Delete a deadline
// @route   DELETE /api/deadlines/:id
// @access  Private
exports.deleteDeadline = async (req, res) => {
  try {
    const deadline = await Deadline.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!deadline) {
      return res.status(404).json({
        success: false,
        error: 'Deadline not found'
      });
    }

    await Deadline.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Deadline deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting deadline:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Mark deadline as completed
// @route   PUT /api/deadlines/:id/complete
// @access  Private
exports.completeDeadline = async (req, res) => {
  try {
    const deadline = await Deadline.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!deadline) {
      return res.status(404).json({
        success: false,
        error: 'Deadline not found'
      });
    }

    deadline.completed = true;
    deadline.completedAt = new Date();
    await deadline.save();

    res.status(200).json({
      success: true,
      data: deadline
    });
  } catch (error) {
    console.error('Error completing deadline:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Get overdue deadlines for dashboard
// @route   GET /api/deadlines/overdue
// @access  Private
exports.getOverdueDeadlines = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const overdueDeadlines = await Deadline.find({
      userId: req.user.id,
      completed: false,
      dueDate: { $lt: today }
    })
    .sort({ dueDate: 1 })
    .limit(5);

    res.status(200).json({
      success: true,
      data: overdueDeadlines
    });
  } catch (error) {
    console.error('Error fetching overdue deadlines:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};
