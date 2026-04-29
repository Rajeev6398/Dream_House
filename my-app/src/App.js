import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Properties from './components/Properties';
import About from './components/About';
import Contact from './components/Contact';
import Toast from './components/Toast';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [toast, setToast] = useState({ show: false, msg: '', type: 'success' });

  const showPage = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg, type = 'success') => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ show: false, msg: '', type: 'success' }), 3000);
  };

  return (
    <div className="app">
      <Navbar showPage={showPage} activePage={activePage} />

      <main className="main-content">
        {activePage === 'home' && <Home showPage={showPage} showToast={showToast} />}
        {activePage === 'properties' && <Properties showToast={showToast} />}
        {activePage === 'about' && <About />}
        {activePage === 'contact' && <Contact showToast={showToast} />}
      </main>

      <Toast show={toast.show} msg={toast.msg} type={toast.type} />
    </div>
  );
}

export default App;
