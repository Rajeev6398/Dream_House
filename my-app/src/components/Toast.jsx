import React from 'react';
import './Toast.css';

function Toast({ show, msg, type = 'success' }) {
  if (!show) return null;

  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
  };

  return (
    <div className={`toast toast-${type} ${show ? 'show' : ''}`}>
      <span className="toast-icon">{icons[type]}</span>
      <span className="toast-msg">{msg}</span>
    </div>
  );
}

export default Toast;
