import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import '../../assets/neumorphic-styles.css';

const PlayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 3L19 12L5 21V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PauseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 4H10V20H6V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 4H18V20H14V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ResetIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23 4V10H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1 20V14H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.51 9A9 9 0 0121.5 14.49" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20.49 15A9 9 0 012.5 9.51" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SettingsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

const PomodoroTimer = () => {
  const { theme } = useTheme();
  const [settings, setSettings] = useState({
    workDuration: 25 * 60,
    shortBreakDuration: 5 * 60,
    longBreakDuration: 15 * 60,
    autoStartBreaks: true,
    autoStartWork: false,
    longBreakInterval: 4
  });

  const [mode, setMode] = useState('work');
  const [timeRemaining, setTimeRemaining] = useState(settings.workDuration);
  const [isActive, setIsActive] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [customTime, setCustomTime] = useState({ minutes: 25, seconds: 0 });

  useEffect(() => {
    let interval = null;
    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => {
          if (time <= 1) {
            handleTimerComplete();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeRemaining]);

  const handleTimerComplete = () => {
    setIsActive(false);
    
    // Play notification sound (if available)
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Pomodoro Timer', {
        body: mode === 'work' ? 'Work session completed! Time for a break.' : 'Break time over! Ready to work?',
        icon: '/favicon.ico'
      });
    }

    if (mode === 'work') {
      const newCompletedSessions = completedSessions + 1;
      setCompletedSessions(newCompletedSessions);
      
      // Auto-switch to break
      const isLongBreak = newCompletedSessions % settings.longBreakInterval === 0;
      const nextMode = isLongBreak ? 'longBreak' : 'shortBreak';
      
      if (settings.autoStartBreaks) {
        setTimeout(() => {
          handleModeChange(nextMode);
          setIsActive(true);
        }, 1000);
      } else {
        handleModeChange(nextMode);
      }
    } else {
      // Break completed
      if (settings.autoStartWork) {
        setTimeout(() => {
          handleModeChange('work');
          setIsActive(true);
        }, 1000);
      } else {
        handleModeChange('work');
      }
    }
  };

  const handleModeChange = (newMode) => {
    setIsActive(false);
    setMode(newMode);
    let duration;
    switch (newMode) {
      case 'work':
        duration = settings.workDuration;
        break;
      case 'shortBreak':
        duration = settings.shortBreakDuration;
        break;
      case 'longBreak':
        duration = settings.longBreakDuration;
        break;
      case 'custom':
        duration = customTime.minutes * 60 + customTime.seconds;
        break;
      default:
        duration = settings.workDuration;
    }
    setTimeRemaining(duration);
  };

  const toggleTimer = () => {
    if (!isActive && 'Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    handleModeChange(mode);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTotalDuration = () => {
    switch (mode) {
      case 'work': return settings.workDuration;
      case 'shortBreak': return settings.shortBreakDuration;
      case 'longBreak': return settings.longBreakDuration;
      case 'custom': return customTime.minutes * 60 + customTime.seconds;
      default: return settings.workDuration;
    }
  };

  const progress = ((getTotalDuration() - timeRemaining) / getTotalDuration()) * 100;

  const getModeConfig = () => {
    switch (mode) {
      case 'work':
        return {
          color: '#6366f1',
          emoji: '💼',
          title: 'Focus Time',
          description: 'Deep work session - eliminate distractions'
        };
      case 'shortBreak':
        return {
          color: '#10b981',
          emoji: '☕',
          title: 'Short Break',
          description: 'Quick refresh - stretch or hydrate'
        };
      case 'longBreak':
        return {
          color: '#f59e0b',
          emoji: '🌟',
          title: 'Long Break',
          description: 'Extended rest - step away and recharge'
        };
      case 'custom':
        return {
          color: '#8b5cf6',
          emoji: '⚡',
          title: 'Custom Timer',
          description: 'Your personalized focus session'
        };
      default:
        return {
          color: '#6366f1',
          emoji: '💼',
          title: 'Focus Time',
          description: 'Deep work session'
        };
    }
  };

  const modeConfig = getModeConfig();

  return (
    <div className={`pomodoro-timer neumorphic-container ${theme}`}>
      {/* Header with Settings */}
      <div className="timer-header">
        <h3 className="timer-title">🍅 Pomodoro Timer</h3>
        <motion.button
          className="settings-btn neumorphic-button"
          onClick={() => setShowSettings(!showSettings)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <SettingsIcon />
        </motion.button>
      </div>

      {/* Sessions Counter */}
      <motion.div
        className="sessions-counter neumorphic-inset"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="sessions-label">Sessions Completed</div>
        <div className="sessions-count" style={{ color: modeConfig.color }}>
          {completedSessions} 🍅
        </div>
        <div className="sessions-progress">
          {Array.from({ length: settings.longBreakInterval }, (_, i) => (
            <div
              key={i}
              className={`session-dot ${i < (completedSessions % settings.longBreakInterval) ? 'completed' : ''}`}
            />
          ))}
        </div>
      </motion.div>

      {/* Mode Selection */}
      <div className="timer-modes">
        {['work', 'shortBreak', 'longBreak', 'custom'].map((timerMode) => (
          <motion.button
            key={timerMode}
            onClick={() => handleModeChange(timerMode)}
            className={`mode-btn neumorphic-button ${mode === timerMode ? 'active' : ''}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              ...(mode === timerMode && {
                background: `linear-gradient(135deg, ${modeConfig.color}20, ${modeConfig.color}10)`,
                borderColor: modeConfig.color
              })
            }}
          >
            {timerMode === 'work' && '💼 Work'}
            {timerMode === 'shortBreak' && '☕ Short'}
            {timerMode === 'longBreak' && '🌟 Long'}
            {timerMode === 'custom' && '⚡ Custom'}
          </motion.button>
        ))}
      </div>

      {/* Custom Time Input */}
      {mode === 'custom' && (
        <motion.div
          className="custom-time-input neumorphic-inset"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="time-inputs">
            <div className="input-group">
              <label>Minutes</label>
              <input
                type="number"
                min="0"
                max="60"
                value={customTime.minutes}
                onChange={(e) => setCustomTime(prev => ({ ...prev, minutes: parseInt(e.target.value) || 0 }))}
                className="neumorphic-input"
              />
            </div>
            <div className="input-group">
              <label>Seconds</label>
              <input
                type="number"
                min="0"
                max="59"
                value={customTime.seconds}
                onChange={(e) => setCustomTime(prev => ({ ...prev, seconds: parseInt(e.target.value) || 0 }))}
                className="neumorphic-input"
              />
            </div>
          </div>
          <motion.button
            className="apply-custom-btn neumorphic-button"
            onClick={() => handleModeChange('custom')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Apply
          </motion.button>
        </motion.div>
      )}

      {/* Timer Display */}
      <div className="timer-display">
        <div className="timer-circle-container">
          <svg className="timer-circle" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={modeConfig.color} stopOpacity="0.8" />
                <stop offset="100%" stopColor={modeConfig.color} stopOpacity="1" />
              </linearGradient>
            </defs>
            <circle
              className="timer-bg-circle"
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="var(--border-color)"
              strokeWidth="8"
            />
            <motion.circle
              className="timer-progress-circle"
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="565.48"
              initial={{ strokeDashoffset: 565.48 }}
              animate={{ strokeDashoffset: 565.48 - (565.48 * progress) / 100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ transform: 'rotate(-90deg)', transformOrigin: '100px 100px' }}
            />
          </svg>
          
          <div className="timer-content">
            <motion.div
              className="mode-emoji"
              animate={{
                scale: isActive ? [1, 1.1, 1] : 1,
                rotate: isActive ? [0, 5, -5, 0] : 0
              }}
              transition={{
                duration: 2,
                repeat: isActive ? Infinity : 0,
                ease: "easeInOut"
              }}
            >
              {modeConfig.emoji}
            </motion.div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={`${mode}-${Math.floor(timeRemaining / 60)}`}
                className="timer-time"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                style={{ color: modeConfig.color }}
              >
                {formatTime(timeRemaining)}
              </motion.div>
            </AnimatePresence>
            
            <div className="mode-title">{modeConfig.title}</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="timer-controls">
        <motion.button
          className="control-btn reset-btn neumorphic-button"
          onClick={resetTimer}
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.2 }}
        >
          <ResetIcon />
        </motion.button>

        <motion.button
          className="control-btn play-pause-btn neumorphic-button"
          onClick={toggleTimer}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={isActive ? {
            boxShadow: [
              `0 0 20px ${modeConfig.color}40`,
              `0 0 30px ${modeConfig.color}60`,
              `0 0 20px ${modeConfig.color}40`
            ]
          } : {}}
          transition={{
            duration: 2,
            repeat: isActive ? Infinity : 0,
            repeatType: "reverse"
          }}
          style={{
            background: isActive
              ? `linear-gradient(135deg, ${modeConfig.color}, ${modeConfig.color}cc)`
              : undefined,
            color: isActive ? 'white' : undefined
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isActive ? 'pause' : 'play'}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {isActive ? <PauseIcon /> : <PlayIcon />}
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mode Description */}
      <motion.div
        className="mode-description neumorphic-inset"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{ borderColor: `${modeConfig.color}40` }}
      >
        {modeConfig.description}
      </motion.div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            className="settings-panel neumorphic-container"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h4>Timer Settings</h4>
            <div className="settings-grid">
              <div className="setting-item">
                <label>Work Duration (min)</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.workDuration / 60}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    workDuration: (parseInt(e.target.value) || 25) * 60
                  }))}
                  className="neumorphic-input"
                />
              </div>
              <div className="setting-item">
                <label>Short Break (min)</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={settings.shortBreakDuration / 60}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    shortBreakDuration: (parseInt(e.target.value) || 5) * 60
                  }))}
                  className="neumorphic-input"
                />
              </div>
              <div className="setting-item">
                <label>Long Break (min)</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.longBreakDuration / 60}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    longBreakDuration: (parseInt(e.target.value) || 15) * 60
                  }))}
                  className="neumorphic-input"
                />
              </div>
              <div className="setting-item">
                <label>Long Break Interval</label>
                <input
                  type="number"
                  min="2"
                  max="10"
                  value={settings.longBreakInterval}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    longBreakInterval: parseInt(e.target.value) || 4
                  }))}
                  className="neumorphic-input"
                />
              </div>
            </div>
            <div className="settings-toggles">
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={settings.autoStartBreaks}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    autoStartBreaks: e.target.checked
                  }))}
                />
                <span>Auto-start breaks</span>
              </label>
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={settings.autoStartWork}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    autoStartWork: e.target.checked
                  }))}
                />
                <span>Auto-start work sessions</span>
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .pomodoro-timer {
          padding: 2rem;
          border-radius: 24px;
          max-width: 400px;
          margin: 0 auto;
        }

        .timer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .timer-title {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .settings-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
        }

        .sessions-counter {
          text-align: center;
          padding: 1.5rem;
          border-radius: 16px;
          margin-bottom: 2rem;
        }

        .sessions-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .sessions-count {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .sessions-progress {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
        }

        .session-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--border-color);
          transition: all 0.3s ease;
        }

        .session-dot.completed {
          background: var(--primary-color);
          box-shadow: 0 0 10px var(--primary-color)40;
        }

        .timer-modes {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .mode-btn {
          padding: 0.75rem;
          border-radius: 12px;
          border: 2px solid transparent;
          cursor: pointer;
          font-weight: 600;
          font-size: 0.875rem;
          transition: all 0.3s ease;
          color: var(--text-primary);
        }

        .mode-btn.active {
          border-color: var(--primary-color);
        }

        .custom-time-input {
          padding: 1rem;
          border-radius: 12px;
          margin-bottom: 2rem;
        }

        .time-inputs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .input-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .neumorphic-input {
          width: 100%;
          padding: 0.75rem;
          border: none;
          border-radius: 8px;
          background: var(--surface-color);
          box-shadow: inset var(--neumorphic-shadow-inset);
          color: var(--text-primary);
          font-size: 1rem;
          text-align: center;
        }

        .neumorphic-input:focus {
          outline: none;
          box-shadow: inset var(--neumorphic-shadow-inset), 0 0 0 2px var(--primary-color);
        }

        .apply-custom-btn {
          width: 100%;
          padding: 0.75rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          color: var(--primary-color);
        }

        .timer-display {
          margin-bottom: 2rem;
        }

        .timer-circle-container {
          position: relative;
          width: 280px;
          height: 280px;
          margin: 0 auto;
        }

        .timer-circle {
          width: 100%;
          height: 100%;
        }

        .timer-content {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
        }

        .mode-emoji {
          font-size: 3rem;
          margin-bottom: 1rem;
          display: block;
        }

        .timer-time {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          font-family: 'SF Mono', 'Monaco', 'Inconsolata', monospace;
        }

        .mode-title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .timer-controls {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .control-btn {
          border-radius: 50%;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .reset-btn {
          width: 50px;
          height: 50px;
          color: var(--text-secondary);
        }

        .play-pause-btn {
          width: 70px;
          height: 70px;
          color: var(--text-primary);
          font-size: 1.25rem;
        }

        .mode-description {
          text-align: center;
          padding: 1rem;
          border-radius: 12px;
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.5;
          border: 1px solid transparent;
        }

        .settings-panel {
          margin-top: 2rem;
          padding: 1.5rem;
          border-radius: 16px;
        }

        .settings-panel h4 {
          margin: 0 0 1.5rem 0;
          color: var(--text-primary);
          font-size: 1.25rem;
          font-weight: 600;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .setting-item label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .settings-toggles {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .toggle-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          color: var(--text-primary);
          font-size: 0.875rem;
        }

        .toggle-item input[type="checkbox"] {
          width: 18px;
          height: 18px;
          accent-color: var(--primary-color);
        }

        @media (max-width: 768px) {
          .pomodoro-timer {
            padding: 1.5rem;
          }

          .timer-circle-container {
            width: 240px;
            height: 240px;
          }

          .timer-time {
            font-size: 2.5rem;
          }

          .mode-emoji {
            font-size: 2.5rem;
          }

          .settings-grid {
            grid-template-columns: 1fr;
          }

          .timer-modes {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default PomodoroTimer;
