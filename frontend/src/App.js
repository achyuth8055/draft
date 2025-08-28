import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './assets/styles.css';
import './assets/neumorphic-styles.css';

import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import AuthContext from './context/AuthContext';
import { useTheme } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import AIAssistant from './components/AIAssistant';

import LandingPage from './pages/LandingPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import DailyTasks from './pages/DailyTasks.jsx';
import StudyGroups from './pages/StudyGroups.jsx';
import StudyPlan from './pages/StudyPlan.jsx';
import SignUp from './pages/SignUp.jsx';
import Login from './pages/Login.jsx';

// This sub-component is used to access the AuthContext from within the Router
const AppContent = () => {
  const { token } = useContext(AuthContext);
  const { theme } = useTheme();

  // Apply theme to document
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="App" data-theme={theme}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route element={<PublicRoute />}>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/daily-tasks" element={<DailyTasks />} />
          <Route path="/study-groups" element={<StudyGroups />} />
          <Route path="/study-plan" element={<StudyPlan />} />
        </Route>
      </Routes>
      
      {/* AI Assistant is now only shown in DailyTasks component */}
    </div>
  );
};

// Main App component
function App() {
  return (
    <Router> {/* <-- Router is the outermost component */}
      <ThemeProvider> {/* <-- Theme Provider wraps everything */}
        <AuthProvider> {/* <-- Provider is inside the Router */}
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
