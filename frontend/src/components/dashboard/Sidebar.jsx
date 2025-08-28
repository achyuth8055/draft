import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthContext from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

// Premium SVG Icon Components
const DashboardIcon = () => ( 
  <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="14" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="3" y="14" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="14" y="14" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

const TasksIcon = () => ( 
  <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="4" cy="6" r="2" fill="currentColor"/>
    <circle cx="4" cy="12" r="2" fill="currentColor"/>
    <circle cx="4" cy="18" r="2" fill="currentColor"/>
  </svg>
);

const PlanIcon = () => ( 
  <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M9 7H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M9 11H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M9 15H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const GroupsIcon = () => ( 
  <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 21V19C17 16.7909 15.2091 15 13 15H5C2.79086 15 1 16.7909 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M23 21V19C22.9992 17.0622 21.6252 15.4206 19.764 15.05" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 3.13C17.8683 3.67056 19.2183 5.41963 19.2183 7.48211C19.2183 9.54459 17.8683 11.2937 16 11.8342" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const LogoutIcon = () => ( 
  <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Sidebar = () => {
  const { user, logoutAction } = useContext(AuthContext);
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.aside 
      className="neu-sidebar"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        width: '280px',
        minHeight: '100vh',
        background: 'var(--bg-secondary)',
        borderRadius: '0 30px 30px 0',
        padding: '2rem 1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem'
      }}
    >
      {/* Logo with 3D Effect */}
      <motion.div 
        className="neu-3d-object"
        style={{
          width: '80px',
          height: '80px',
          margin: '0 auto 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
          fontWeight: 'bold',
          background: 'var(--primary-gradient)',
          color: 'white'
        }}
        whileHover={{ scale: 1.1 }}
      >
        📚
      </motion.div>
      
      <div style={{
        textAlign: 'center',
        fontSize: '1.5rem',
        fontWeight: '700',
        background: 'var(--primary-gradient)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        marginBottom: '1rem'
      }}>
        StudyTracker
      </div>

      {/* User Profile */}
      {user && (
        <motion.div 
          className="neu-card"
          style={{
            padding: '1.5rem',
            textAlign: 'center',
            borderRadius: '20px'
          }}
          whileHover={{ scale: 1.02 }}
        >
          <motion.div 
            className="neu-3d-object"
            style={{
              width: '60px',
              height: '60px',
              margin: '0 auto 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              background: 'var(--primary-gradient)',
              color: 'white'
            }}
            whileHover={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
          >
            {user.name ? user.name.charAt(0).toUpperCase() : '?'}
          </motion.div>
          <div style={{
            fontWeight: '600',
            color: 'var(--text-primary)',
            marginBottom: '0.5rem'
          }}>
            {user.name ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : 'User'}
          </div>
          <div style={{
            fontSize: '0.875rem',
            color: 'var(--text-secondary)'
          }}>
            ● Online
          </div>
        </motion.div>
      )}

      {/* Theme Toggle */}
      <motion.div 
        className="neu-card"
        style={{
          padding: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <span style={{ 
          color: 'var(--text-primary)', 
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
          {theme === 'dark' ? 'Dark' : 'Light'} Mode
        </span>
        <motion.div
          className={`neu-toggle ${theme === 'dark' ? 'active' : ''}`}
          onClick={toggleTheme}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div 
            className="neu-toggle-slider"
            animate={{ 
              x: theme === 'dark' ? 30 : 0,
              background: theme === 'dark' ? 'var(--primary-gradient)' : 'var(--bg-primary)'
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      </motion.div>

      {/* Navigation */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <NavLink to="/dashboard" className="neu-sidebar-item">
          <DashboardIcon />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/daily-tasks" className="neu-sidebar-item">
          <TasksIcon />
          <span>Daily Tasks</span>
        </NavLink>
        <NavLink to="/study-plan" className="neu-sidebar-item">
          <PlanIcon />
          <span>Study Plan</span>
        </NavLink>
        <NavLink to="/study-groups" className="neu-sidebar-item">
          <GroupsIcon />
          <span>Study Groups</span>
        </NavLink>
      </nav>

      {/* Logout */}
      <motion.button 
        onClick={logoutAction} 
        className="neu-button-danger"
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem'
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <LogoutIcon />
        <span>Log Out</span>
      </motion.button>
    </motion.aside>
  );
};

export default Sidebar;
