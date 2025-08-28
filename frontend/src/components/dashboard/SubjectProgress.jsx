import React from 'react';
import { motion } from 'framer-motion';

const SubjectProgressBar = ({ subject, percentage, totalSubtopics, completedSubtopics, gradient }) => (
  <motion.div 
    className="subject-progress-item"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.3 }}
    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
  >
    <div className="subject-info">
      <span className="subject-name">{subject}</span>
      <span className="subject-topics">
        {completedSubtopics || 0}/{totalSubtopics || 0} subtopics completed
      </span>
    </div>
    <div className="subject-progress-bar">
      <motion.div 
        className="subject-progress-fill" 
        style={{ 
          width: `${percentage}%`,
          background: gradient || 'linear-gradient(90deg, var(--premium-purple), var(--premium-pink))'
        }}
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      ></motion.div>
    </div>
    <span className="subject-progress-percentage">{percentage}%</span>
  </motion.div>
);

const SubjectProgress = ({ subjects }) => {
  return (
    <motion.div 
      className="widget-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="widget-title">Subject Progress</h3>
      <div className="subject-progress-list">
        {subjects && subjects.length > 0 ? (
          subjects.map((subject, index) => (
            <SubjectProgressBar 
              key={`${subject.name}-${index}`}
              subject={subject.name} 
              percentage={subject.progress} 
              totalSubtopics={subject.totalSubtopics}
              completedSubtopics={subject.completedSubtopics}
              gradient={subject.gradient}
            />
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ 
              color: 'var(--text-secondary)', 
              textAlign: 'center', 
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem'
            }}
          >
            <div style={{ fontSize: '3rem', opacity: 0.5 }}>📚</div>
            <p style={{ margin: 0, fontSize: '1.1rem' }}>
              No subjects found. Go to the Study Plan page to add one!
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default SubjectProgress;



/*

improve the Ui with smooth animation with asthetic colours and toggler dark theme professional userinterface
2.add validation checks during signup and login check
3 in study group-> ony authorised user can have access to create the group and while pressing the create buttion it should prompt the community guidlines saying do not use 18+ words or somthing like that
and add checks to avoid the bad words 
4.unable to update the number of topics dynamically from the database example {i created subject called [DSA] have topics 1.arrays,2strings,3trees } so in dashboard topics sould be 3 like that should the number of topics in that subject 
5.matching the weekly progress bars with actual user data 
6.Ai chat assistant should be avaliable only in todays task component,
7.main feature adding the deadline calander for every topic, and showing the dealdine for taske that yet to complete in dashboard
8,also improve the UI quality for the timer inside the daily task component 
9.beside the daily task it shoudl display the today date, and under this component add upcoming deadlines list and add dding add to todays task list
*/
