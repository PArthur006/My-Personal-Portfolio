import React, { useEffect } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import ProjectsPage from './components/ProjectsPage/ProjectsPage';
import { ThemeProvider } from './contexts/ThemeContext';
import contactData from './data/contactData';

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash]);

  return (
    <div key={location.pathname} className="page-transition">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ThemeProvider>
        <div className="App">
          <Header />

          <main id="main-content">
            <AnimatedRoutes />
          </main>

          <footer>
            <div className="footer-inner">
              <p>
                © {new Date().getFullYear()}{' '}
                <a
                  href={contactData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pedro Arthur Rodrigues
                </a>
                {contactData.websiteLabel ? ` · ${contactData.websiteLabel}` : ''}
              </p>
            </div>
          </footer>
        </div>
      </ThemeProvider>
    </Router>
  );
}

export default App;
