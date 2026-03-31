import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import WelcomeToast from './components/WelcomeToast';

import Home from './pages/Home';
import RegisterPage from './pages/RegisterPage';
import FindBloodPage from './pages/FindBloodPage';
import DashboardPage from './pages/DashboardPage';
import EmergencyPage from './pages/EmergencyPage';
import AnalyticsPage from './pages/AnalyticsPage';
import TraceabilityPage from './pages/TraceabilityPage';
import { useState, useEffect } from 'react';

function App() {
  const [socketPing, setSocketPing] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSocketPing("🔴 Socket.io Live Alert: Urgent O- match requested nearby at Yashoda Hospital (1km)");
    }, 6000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <ToastProvider>
      <BrowserRouter>
        <WelcomeToast />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/find-blood" element={<FindBloodPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/traceability" element={<TraceabilityPage />} />
        </Routes>
        <Footer />
        <Chatbot />
        {socketPing && (
          <div className="socket-notification">
            <div className="ping"></div>
            <span>{socketPing}</span>
            <button onClick={() => setSocketPing(null)} style={{background:'none', border:'none', color:'#aaa', cursor:'pointer', fontSize: '1rem', marginLeft: '0.5rem'}}>✕</button>
          </div>
        )}
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
