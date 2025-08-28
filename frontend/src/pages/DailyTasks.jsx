import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';
import TodoList from '../components/dailytask/TodoList';
import PomodoroTimer from '../components/dailytask/PomodoroTimer';
import AIAssistant from '../components/AIAssistant';
import UpcomingDeadlines from '../components/deadlines/UpcomingDeadlines';
import DeadlineCalendar from '../components/calendar/DeadlineCalendar';
import '../assets/neumorphic-styles.css';

const DailyTasks = () => {
  const { theme } = useTheme();
  const { token } = useContext(AuthContext);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [completionSuggestion, setCompletionSuggestion] = useState(null);

  const today = new Date();
  const todayFormatted = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleAddToToday = (deadline) => {
    // Add deadline to today's task list
    console.log('Adding to today:', deadline);
    // This would integrate with TodoList component
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setShowCalendar(false);
  };

  // Mock function to simulate task completion suggestions at 80%
  const checkTaskCompletion = () => {
    // This would be called when tasks are updated
    const completionRate = 0.85; // Mock 85% completion
    if (completionRate >= 0.8 && !completionSuggestion) {
      setCompletionSuggestion({
        message: "Great progress! You're 85% done with today's tasks. Consider taking a short break or tackling one more task to finish strong!",
        suggestions: [
          "Take a 10-minute break",
          "Complete one more small task",
          "Review tomorrow's priorities",
          "Celebrate your progress!"
        ]
      });
    }
  };

  useEffect(() => {
    // Simulate checking completion rate
    const timer = setTimeout(() => {
      checkTaskCompletion();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`dashboard-container ${theme}`}>
      <Sidebar />
      <main className="dashboard-main-content">
        <Header title="Daily Tasks" />
        
        {/* Today's Date Display with 3D Effect */}
        <motion.div
          className="today-date-card neumorphic-container"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="date-content">
            <motion.div
              className="date-icon"
              animate={{ 
                rotateY: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              📅
            </motion.div>
            <div className="date-text">
              <h2 className="date-title">{todayFormatted}</h2>
              <p className="date-subtitle">Let's make today productive!</p>
            </div>
            <motion.button
              className="calendar-toggle-btn neumorphic-button"
              onClick={() => setShowCalendar(!showCalendar)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {showCalendar ? '📋 Tasks' : '📅 Calendar'}
            </motion.button>
          </div>
        </motion.div>

        {/* Task Completion Suggestion */}
        <AnimatePresence>
          {completionSuggestion && (
            <motion.div
              className="completion-suggestion neumorphic-container"
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="suggestion-header">
                <span className="suggestion-icon">🎉</span>
                <h3>You're doing great!</h3>
                <motion.button
                  className="close-suggestion"
                  onClick={() => setCompletionSuggestion(null)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ×
                </motion.button>
              </div>
              <p className="suggestion-message">{completionSuggestion.message}</p>
              <div className="suggestion-actions">
                {completionSuggestion.suggestions.map((suggestion, index) => (
                  <motion.button
                    key={index}
                    className="suggestion-btn neumorphic-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <div className="daily-tasks-layout">
          <AnimatePresence mode="wait">
            {showCalendar ? (
              <motion.div
                key="calendar"
                className="calendar-section"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <DeadlineCalendar 
                  onDateSelect={handleDateSelect}
                  selectedDate={selectedDate}
                />
              </motion.div>
            ) : (
              <motion.div
                key="tasks"
                className="tasks-section"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="tasks-grid">
                  <div className="tasks-left">
                    <TodoList />
                    <UpcomingDeadlines onAddToToday={handleAddToToday} />
                  </div>
                  <div className="tasks-right">
                    <PomodoroTimer />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      
      {/* AI Assistant - Only available in Daily Tasks */}
      {token && <AIAssistant />}

      <style jsx>{`
        .today-date-card {
          margin-bottom: 2rem;
          padding: 2rem;
          border-radius: 24px;
          position: relative;
          overflow: hidden;
        }

        .today-date-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, 
            var(--primary-color)20, 
            var(--secondary-color)10);
          opacity: 0.1;
          z-index: 0;
        }

        .date-content {
          display: flex;
          align-items: center;
          gap: 2rem;
          position: relative;
          z-index: 1;
        }

        .date-icon {
          font-size: 4rem;
          filter: drop-shadow(0 4px 8px rgba(0,0,0,0.2));
        }

        .date-text {
          flex: 1;
        }

        .date-title {
          margin: 0 0 0.5rem 0;
          font-size: 1.75rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .date-subtitle {
          margin: 0;
          color: var(--text-secondary);
          font-size: 1.1rem;
          font-weight: 500;
        }

        .calendar-toggle-btn {
          padding: 1rem 2rem;
          border-radius: 16px;
          border: none;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          color: var(--primary-color);
          min-width: 140px;
        }

        .completion-suggestion {
          margin-bottom: 2rem;
          padding: 2rem;
          border-radius: 20px;
          border-left: 4px solid var(--primary-color);
          background: linear-gradient(135deg, 
            var(--surface-color), 
            rgba(var(--primary-color-rgb), 0.05));
        }

        .suggestion-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .suggestion-icon {
          font-size: 2rem;
        }

        .suggestion-header h3 {
          margin: 0;
          flex: 1;
          color: var(--text-primary);
          font-size: 1.25rem;
          font-weight: 600;
        }

        .close-suggestion {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          background: var(--surface-color);
          color: var(--text-secondary);
          cursor: pointer;
          font-size: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .suggestion-message {
          margin: 0 0 1.5rem 0;
          color: var(--text-primary);
          line-height: 1.6;
        }

        .suggestion-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .suggestion-btn {
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          font-weight: 500;
          color: var(--text-primary);
          font-size: 0.875rem;
        }

        .daily-tasks-layout {
          min-height: 600px;
        }

        .tasks-grid {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 2rem;
          height: 100%;
        }

        .tasks-left {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .tasks-right {
          position: sticky;
          top: 2rem;
          height: fit-content;
        }

        .calendar-section {
          width: 100%;
        }

        @media (max-width: 1200px) {
          .tasks-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .tasks-right {
            position: static;
          }
        }

        @media (max-width: 768px) {
          .today-date-card {
            padding: 1.5rem;
          }

          .date-content {
            flex-direction: column;
            text-align: center;
            gap: 1rem;
          }

          .date-icon {
            font-size: 3rem;
          }

          .date-title {
            font-size: 1.5rem;
          }

          .completion-suggestion {
            padding: 1.5rem;
          }

          .suggestion-actions {
            flex-direction: column;
          }

          .suggestion-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default DailyTasks;
