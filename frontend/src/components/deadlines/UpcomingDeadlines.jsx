import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import '../../assets/neumorphic-styles.css';

const UpcomingDeadlines = ({ onAddToToday }) => {
  const { theme } = useTheme();
  const [deadlines, setDeadlines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUpcomingDeadlines();
  }, []);

  const fetchUpcomingDeadlines = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/deadlines/upcoming', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setDeadlines(data);
      }
    } catch (error) {
      console.error('Error fetching upcoming deadlines:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsCompleted = async (deadlineId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/deadlines/${deadlineId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ completed: true })
      });
      
      if (response.ok) {
        setDeadlines(prev => prev.filter(d => d._id !== deadlineId));
      }
    } catch (error) {
      console.error('Error marking deadline as completed:', error);
    }
  };

  const getDaysUntilDeadline = (date) => {
    const today = new Date();
    const deadlineDate = new Date(date);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUrgencyClass = (daysUntil) => {
    if (daysUntil < 0) return 'overdue';
    if (daysUntil === 0) return 'today';
    if (daysUntil <= 3) return 'urgent';
    if (daysUntil <= 7) return 'soon';
    return 'normal';
  };

  const getUrgencyText = (daysUntil) => {
    if (daysUntil < 0) return `${Math.abs(daysUntil)} days overdue`;
    if (daysUntil === 0) return 'Due today';
    if (daysUntil === 1) return 'Due tomorrow';
    return `${daysUntil} days left`;
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  if (loading) {
    return (
      <div className={`upcoming-deadlines neumorphic-container ${theme}`}>
        <div className="loading-spinner">
          <motion.div
            className="spinner"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p>Loading deadlines...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`upcoming-deadlines neumorphic-container ${theme}`}>
      <div className="deadlines-header">
        <h3>📅 Upcoming Deadlines</h3>
        <span className="deadline-count">{deadlines.length} pending</span>
      </div>

      {deadlines.length === 0 ? (
        <motion.div
          className="no-deadlines"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="no-deadlines-icon">🎉</div>
          <p>No upcoming deadlines!</p>
          <span>You're all caught up</span>
        </motion.div>
      ) : (
        <div className="deadlines-list">
          <AnimatePresence>
            {deadlines.map((deadline, index) => {
              const daysUntil = getDaysUntilDeadline(deadline.date);
              const urgencyClass = getUrgencyClass(daysUntil);
              
              return (
                <motion.div
                  key={deadline._id}
                  className={`deadline-item ${urgencyClass}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  layout
                >
                  <div className="deadline-content">
                    <div className="deadline-header">
                      <div className="deadline-title">
                        <span className="priority-icon">
                          {getPriorityIcon(deadline.priority)}
                        </span>
                        <h4>{deadline.title}</h4>
                      </div>
                      <div className={`urgency-badge ${urgencyClass}`}>
                        {getUrgencyText(daysUntil)}
                      </div>
                    </div>
                    
                    <div className="deadline-details">
                      {deadline.subject && (
                        <span className="subject-tag">{deadline.subject}</span>
                      )}
                      <span className="deadline-date">
                        {new Date(deadline.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    
                    {deadline.description && (
                      <p className="deadline-description">{deadline.description}</p>
                    )}
                  </div>

                  <div className="deadline-actions">
                    <motion.button
                      className="add-to-today-btn neumorphic-button"
                      onClick={() => onAddToToday && onAddToToday(deadline)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Add to today's tasks"
                    >
                      ➕
                    </motion.button>
                    <motion.button
                      className="complete-btn neumorphic-button"
                      onClick={() => markAsCompleted(deadline._id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Mark as completed"
                    >
                      ✓
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <style jsx>{`
        .upcoming-deadlines {
          padding: 1.5rem;
          border-radius: 20px;
          margin: 1rem 0;
        }

        .deadlines-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .deadlines-header h3 {
          margin: 0;
          color: var(--text-primary);
          font-size: 1.25rem;
          font-weight: 600;
        }

        .deadline-count {
          background: var(--primary-color);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .loading-spinner {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 2rem;
          color: var(--text-secondary);
        }

        .spinner {
          width: 40px;
          height: 40px;
          border: 3px solid var(--border-color);
          border-top: 3px solid var(--primary-color);
          border-radius: 50%;
          margin-bottom: 1rem;
        }

        .no-deadlines {
          text-align: center;
          padding: 2rem;
          color: var(--text-secondary);
        }

        .no-deadlines-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .no-deadlines p {
          margin: 0 0 0.5rem 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .deadlines-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .deadline-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 1rem;
          border-radius: 16px;
          background: var(--surface-color);
          box-shadow: var(--neumorphic-shadow);
          border-left: 4px solid var(--border-color);
          transition: all 0.3s ease;
        }

        .deadline-item:hover {
          transform: translateY(-2px);
          box-shadow: var(--neumorphic-shadow-hover);
        }

        .deadline-item.overdue {
          border-left-color: #ff4757;
          background: rgba(255, 71, 87, 0.05);
        }

        .deadline-item.today {
          border-left-color: #ff6b35;
          background: rgba(255, 107, 53, 0.05);
        }

        .deadline-item.urgent {
          border-left-color: #ffa502;
          background: rgba(255, 165, 2, 0.05);
        }

        .deadline-item.soon {
          border-left-color: #f39c12;
          background: rgba(243, 156, 18, 0.05);
        }

        .deadline-content {
          flex: 1;
        }

        .deadline-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.5rem;
        }

        .deadline-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .priority-icon {
          font-size: 0.875rem;
        }

        .deadline-title h4 {
          margin: 0;
          color: var(--text-primary);
          font-size: 1rem;
          font-weight: 600;
        }

        .urgency-badge {
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
          white-space: nowrap;
        }

        .urgency-badge.overdue {
          background: #ff4757;
          color: white;
        }

        .urgency-badge.today {
          background: #ff6b35;
          color: white;
        }

        .urgency-badge.urgent {
          background: #ffa502;
          color: white;
        }

        .urgency-badge.soon {
          background: #f39c12;
          color: white;
        }

        .urgency-badge.normal {
          background: var(--border-color);
          color: var(--text-secondary);
        }

        .deadline-details {
          display: flex;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }

        .subject-tag {
          background: var(--primary-color);
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 8px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .deadline-date {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .deadline-description {
          margin: 0;
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.4;
        }

        .deadline-actions {
          display: flex;
          gap: 0.5rem;
          margin-left: 1rem;
        }

        .add-to-today-btn, .complete-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.875rem;
        }

        .add-to-today-btn {
          color: var(--primary-color);
        }

        .complete-btn {
          color: #2ed573;
        }

        @media (max-width: 768px) {
          .upcoming-deadlines {
            padding: 1rem;
          }

          .deadline-item {
            flex-direction: column;
            gap: 1rem;
          }

          .deadline-actions {
            margin-left: 0;
            align-self: flex-end;
          }

          .deadline-header {
            flex-direction: column;
            gap: 0.5rem;
            align-items: flex-start;
          }

          .deadline-details {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default UpcomingDeadlines;
