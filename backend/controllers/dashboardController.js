const Task = require('../models/Task');
const Subject = require('../models/StudyPlan');
const Deadline = require('../models/Deadline');

// @desc    Get all dashboard stats for the logged-in user
exports.getDashboardStats = async (req, res) => {
  try {
    // 1. Get Task Summary
    const completedTasks = await Task.countDocuments({ userId: req.user.id, completed: true });
    const upcomingTasks = await Task.countDocuments({ userId: req.user.id, completed: false });

    // 2. Get Subject Progress
    const subjects = await Subject.find({ userId: req.user.id });
    const subjectProgress = subjects.map(subject => {
      const totalSubtopics = subject.topics.reduce((acc, topic) => acc + topic.subtopics.length, 0);
      if (totalSubtopics === 0) {
        return { 
          name: subject.name, 
          progress: 0, 
          gradient: subject.gradient,
          topics: subject.topics,
          totalSubtopics: 0,
          completedSubtopics: 0
        };
      }
      const completedSubtopics = subject.topics.reduce((acc, topic) =>
        acc + topic.subtopics.filter(st => st.completed).length, 0);
      
      const progress = Math.round((completedSubtopics / totalSubtopics) * 100);
      return { 
        name: subject.name, 
        progress, 
        gradient: subject.gradient,
        topics: subject.topics,
        totalSubtopics,
        completedSubtopics
      };
    });

    // 3. Get Weekly Progress Data
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay()); // Start of current week (Sunday)
    
    const weeklyProgress = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(weekStart);
      currentDay.setDate(weekStart.getDate() + i);
      
      const startOfDay = new Date(currentDay);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(currentDay);
      endOfDay.setHours(23, 59, 59, 999);
      
      const tasksCompleted = await Task.countDocuments({
        userId: req.user.id,
        completed: true,
        updatedAt: { $gte: startOfDay, $lte: endOfDay }
      });
      
      weeklyProgress.push({
        day: dayNames[i],
        tasks: tasksCompleted,
        date: currentDay.toISOString().split('T')[0]
      });
    }

    // 4. Get Overdue Deadlines for Dashboard
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const overdueDeadlines = await Deadline.find({
      userId: req.user.id,
      completed: false,
      dueDate: { $lt: today }
    })
    .sort({ dueDate: 1 })
    .limit(5);

    // 5. Combine all stats into one object
    const stats = {
      taskSummary: {
        completed: completedTasks,
        upcoming: upcomingTasks,
      },
      subjectProgress: subjectProgress,
      weeklyProgress: weeklyProgress,
      overdueDeadlines: overdueDeadlines,
    };

    res.status(200).json({ success: true, data: stats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
