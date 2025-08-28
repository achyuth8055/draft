import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import '../../assets/neumorphic-styles.css';

const DeadlineCalendar = ({ onDateSelect, selectedDate }) => {
  const { theme } = useTheme();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [deadlines, setDeadlines] = useState([]);
  const [showAddDeadline, setShowAddDeadline] = useState(false);
  const [newDeadline, setNewDeadline] = useState({
    title: '',
    description: '',
    date: '',
    priority: 'medium',
    subject: ''
  });

  useEffect(() => {
    fetchDeadlines();
  }, [currentDate]);

  const fetchDeadlines = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/deadlines', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setDeadlines(data);
      }
    } catch (error) {
      console.error('Error fetching deadlines:', error);
    }
  };

  const addDeadline = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/deadlines', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newDeadline)
      });
      
      if (response.ok) {
        setNewDeadline({
          title: '',
          description: '',
          date: '',
          priority: 'medium',
          subject: ''
        });
        setShowAddDeadline(false);
        fetchDeadlines();
      }
    } catch (error) {
      console.error('Error adding deadline:', error);
    }
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getDeadlinesForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return deadlines.filter(deadline => 
      deadline.date.split('T')[0] === dateStr
    );
  };

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="calendar-day empty"></div>
      );
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const dayDeadlines = getDeadlinesForDate(date);
      const isSelected = selectedDate && 
        date.toDateString() === selectedDate.toDateString();
      const isToday = date.toDateString() === new Date().toDateString();

      days.push(
        <motion.div
          key={day}
          className={`calendar-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
          onClick={() => onDateSelect && onDateSelect(date)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="day-number">{day}</span>
          {dayDeadlines.length > 0 && (
            <div className="deadline-indicators">
              {dayDeadlines.slice(0, 3).map((deadline, index) => (
                <div
                  key={index}
                  className={`deadline-dot priority-${deadline.priority}`}
                  title={deadline.title}
                />
              ))}
              {dayDeadlines.length > 3 && (
                <div className="deadline-dot more">+{dayDeadlines.length - 3}</div>
              )}
            </div>
          )}
        </motion.div>
      );
    }

    return days;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ff4757';
      case 'medium': return '#ffa502';
      case 'low': return '#2ed573';
      default: return '#747d8c';
    }
  };

  return (
    <div className={`deadline-calendar neumorphic-container ${theme}`}>
      {/* Calendar Header */}
      <div className="calendar-header">
        <motion.button
          className="nav-button neumorphic-button"
          onClick={() => navigateMonth(-1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ←
        </motion.button>
        
        <h3 className="month-year">
          {currentDate.toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
          })}
        </h3>
        
        <motion.button
          className="nav-button neumorphic-button"
          onClick={() => navigateMonth(1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          →
        </motion.button>
      </div>

      {/* Add Deadline Button */}
      <motion.button
        className="add-deadline-btn neumorphic-button"
        onClick={() => setShowAddDeadline(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        + Add Deadline
      </motion.button>

      {/* Calendar Grid */}
      <div className="calendar-grid">
        {/* Day headers */}
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="day-header">{day}</div>
        ))}
        
        {/* Calendar days */}
        {renderCalendarDays()}
      </div>

      {/* Add Deadline Modal */}
      <AnimatePresence>
        {showAddDeadline && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddDeadline(false)}
          >
            <motion.div
              className="deadline-modal neumorphic-container"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Add New Deadline</h3>
              
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  className="neumorphic-input"
                  value={newDeadline.title}
                  onChange={(e) => setNewDeadline({...newDeadline, title: e.target.value})}
                  placeholder="Enter deadline title"
                />
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  className="neumorphic-input"
                  value={newDeadline.subject}
                  onChange={(e) => setNewDeadline({...newDeadline, subject: e.target.value})}
                  placeholder="Enter subject"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="neumorphic-input"
                  value={newDeadline.description}
                  onChange={(e) => setNewDeadline({...newDeadline, description: e.target.value})}
                  placeholder="Enter description"
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    className="neumorphic-input"
                    value={newDeadline.date}
                    onChange={(e) => setNewDeadline({...newDeadline, date: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Priority</label>
                  <select
                    className="neumorphic-input"
                    value={newDeadline.priority}
                    onChange={(e) => setNewDeadline({...newDeadline, priority: e.target.value})}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <motion.button
                  className="cancel-btn neumorphic-button"
                  onClick={() => setShowAddDeadline(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  className="add-btn neumorphic-button primary"
                  onClick={addDeadline}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Add Deadline
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .deadline-calendar {
          padding: 2rem;
          border-radius: 20px;
          margin: 1rem 0;
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .nav-button {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          font-size: 1.2rem;
          cursor: pointer;
        }

        .month-year {
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
          color: var(--text-primary);
        }

        .add-deadline-btn {
          width: 100%;
          padding: 0.75rem;
          margin-bottom: 1.5rem;
          border-radius: 12px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          color: var(--primary-color);
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 1px;
          background: var(--border-color);
          border-radius: 12px;
          overflow: hidden;
        }

        .day-header {
          background: var(--surface-color);
          padding: 0.75rem;
          text-align: center;
          font-weight: 600;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .calendar-day {
          background: var(--surface-color);
          min-height: 80px;
          padding: 0.5rem;
          cursor: pointer;
          position: relative;
          transition: all 0.3s ease;
        }

        .calendar-day:hover {
          background: var(--hover-color);
        }

        .calendar-day.selected {
          background: var(--primary-color);
          color: white;
        }

        .calendar-day.today {
          border: 2px solid var(--primary-color);
        }

        .calendar-day.empty {
          cursor: default;
          opacity: 0.3;
        }

        .day-number {
          font-weight: 600;
          font-size: 0.875rem;
        }

        .deadline-indicators {
          position: absolute;
          bottom: 4px;
          left: 4px;
          right: 4px;
          display: flex;
          gap: 2px;
          flex-wrap: wrap;
        }

        .deadline-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          font-size: 0.6rem;
        }

        .deadline-dot.priority-high {
          background: #ff4757;
        }

        .deadline-dot.priority-medium {
          background: #ffa502;
        }

        .deadline-dot.priority-low {
          background: #2ed573;
        }

        .deadline-dot.more {
          background: var(--text-secondary);
          width: auto;
          height: auto;
          padding: 1px 3px;
          border-radius: 8px;
          color: white;
          font-size: 0.5rem;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .deadline-modal {
          width: 90%;
          max-width: 500px;
          padding: 2rem;
          border-radius: 20px;
        }

        .deadline-modal h3 {
          margin: 0 0 1.5rem 0;
          color: var(--text-primary);
          text-align: center;
        }

        .form-group {
          margin-bottom: 1rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .neumorphic-input {
          width: 100%;
          padding: 0.75rem;
          border: none;
          border-radius: 12px;
          background: var(--surface-color);
          box-shadow: inset var(--neumorphic-shadow-inset);
          color: var(--text-primary);
          font-size: 0.875rem;
        }

        .neumorphic-input:focus {
          outline: none;
          box-shadow: inset var(--neumorphic-shadow-inset), 0 0 0 2px var(--primary-color);
        }

        .modal-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .cancel-btn, .add-btn {
          flex: 1;
          padding: 0.75rem;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .add-btn.primary {
          background: var(--primary-color);
          color: white;
        }

        @media (max-width: 768px) {
          .deadline-calendar {
            padding: 1rem;
          }
          
          .calendar-day {
            min-height: 60px;
            padding: 0.25rem;
          }
          
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default DeadlineCalendar;
