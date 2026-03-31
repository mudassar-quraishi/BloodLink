import { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ show: false, icon: '', title: '', msg: '' });

  const showToast = useCallback((icon, title, msg) => {
    setToast({ show: true, icon, title, msg });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 5000);
  }, []);

  const closeToast = useCallback(() => {
    setToast(prev => ({ ...prev, show: false }));
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className={`toast ${toast.show ? 'show' : ''}`}>
        <div className="toast-icon">{toast.icon}</div>
        <div className="toast-content">
          <div className="toast-title">{toast.title}</div>
          <div className="toast-msg">{toast.msg}</div>
        </div>
        <span className="toast-close" onClick={closeToast}>×</span>
      </div>
    </ToastContext.Provider>
  );
}
