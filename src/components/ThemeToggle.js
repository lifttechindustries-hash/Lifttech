import React from 'react';

function ThemeToggle({ theme, onToggle }) {
  return (
    <button 
      className="theme-toggle" 
      type="button" 
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <div className="theme-toggle-inner">
        <span className={`theme-icon ${theme === 'dark' ? 'moon' : 'sun'}`}>
          {theme === 'dark' ? '🌙' : '☀️'}
        </span>
        <span className="theme-label">
          {theme === 'dark' ? 'Dark' : 'Light'}
        </span>
      </div>
    </button>
  );
}

export default ThemeToggle;
