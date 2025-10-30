import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './css/main.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Departments from './components/Departments';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Login from './components/Login';
import Signup from './components/Signup';
import Appointments from './components/Appointments';
import MakeAppointment from './components/MakeAppointment';
import CheckAppointments from './components/CheckAppointments';
import AdminDashboard from './components/AdminDashboard';

export const AuthContext = React.createContext();

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [user, setUser] = useState({ 
    email: localStorage.getItem('userEmail'), 
    name: localStorage.getItem('userName') 
  });

  useEffect(() => {
    // Admin account setup
    const adminAccount = { email: 'admin@careconnect.com', password: 'admin123', name: 'Admin' };
    localStorage.setItem('adminAccount', JSON.stringify(adminAccount));

    // Initialize AOS, GLightbox, PureCounter if loaded
    if (window.AOS) window.AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false });
    if (window.GLightbox) window.GLightbox({ selector: '.glightbox' });
    if (window.PureCounter) new window.PureCounter();

    // Scroll handling
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);

    // Preloader fallback
    const preloaderTimer = setTimeout(() => setShowPreloader(false), 2000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(preloaderTimer);
    };
  }, []);

  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Router>
      <AuthContext.Provider value={{ user, setUser }}>
        <div className={`App ${isScrolled ? 'scrolled' : ''}`}>
          <Header />

          <Routes>
            {/* Default route to homepage */}
            <Route
              path="/"
              element={
                <main className="main">
                  <Hero />
                  <About />
                  <Services />
                  <Departments />
                  <Testimonials />
                </main>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/make-appointment" element={<MakeAppointment />} />
            <Route path="/check-appointments" element={<CheckAppointments />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />

            {/* Redirect unknown routes to homepage */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Footer />

          {/* Scroll to top button */}
          <button
            id="scroll-top"
            className={`scroll-top d-flex align-items-center justify-content-center ${isScrolled ? 'active' : ''}`}
            onClick={handleScrollTop}
            style={{ background: 'none', border: 'none', padding: 0 }}
          >
            <i className="bi bi-arrow-up-short"></i>
          </button>

          {/* Preloader */}
          {showPreloader && <div id="preloader"></div>}
        </div>
      </AuthContext.Provider>
    </Router>
  );
}

export default App;
