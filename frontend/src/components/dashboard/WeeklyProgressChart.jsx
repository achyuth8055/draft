import React from 'react';
import { motion } from 'framer-motion';

const WeeklyProgressChart = ({ weeklyData }) => {
  // Use provided data or fallback to empty array
  const data = weeklyData || [];
  const maxTasks = data.length > 0 ? Math.max(...data.map(d => d.tasks)) : 1;
  const today = new Date().toISOString().split('T')[0];

  return (
    <motion.div 
      className="widget-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="widget-title">Weekly Progress</h3>
      <div className="chart-container">
        {data.length > 0 ? (
          data.map((dayData, index) => {
            const isToday = dayData.date === today;
            const height = maxTasks > 0 ? (dayData.tasks / maxTasks) * 100 : 0;
            
            return (
              <div className="chart-bar-group" key={`${dayData.day}-${dayData.date}`}>
                <motion.div 
                  className="chart-bar" 
                  style={{ 
                    height: `${height}%`,
                    background: isToday 
                      ? 'linear-gradient(135deg, var(--premium-cyan), var(--premium-green))'
                      : 'linear-gradient(135deg, var(--premium-purple), var(--premium-pink))',
                    boxShadow: isToday ? '0 0 15px rgba(0, 191, 255, 0.5)' : 'none'
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.1,
                    ease: "easeOut" 
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    transition: { duration: 0.2 }
                  }}
                >
                  <div className="chart-bar-tooltip">
                    {dayData.tasks} task{dayData.tasks !== 1 ? 's' : ''} completed
                    {isToday && <div style={{ fontSize: '0.8em', marginTop: '2px' }}>Today</div>}
                  </div>
                </motion.div>
                <div 
                  className="chart-label"
                  style={{
                    color: isToday ? 'var(--premium-cyan)' : 'var(--text-secondary)',
                    fontWeight: isToday ? '600' : '500'
                  }}
                >
                  {dayData.day}
                </div>
              </div>
            );
          })
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '200px',
              color: 'var(--text-secondary)',
              gap: '1rem'
            }}
          >
            <div style={{ fontSize: '3rem', opacity: 0.5 }}>📊</div>
            <p style={{ margin: 0, textAlign: 'center' }}>
              Complete some tasks to see your weekly progress!
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default WeeklyProgressChart;
