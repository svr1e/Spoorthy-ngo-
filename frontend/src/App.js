import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Committee from './pages/Committee';
import Projects from './pages/Projects';
import Donate from './pages/Donate';
import Volunteer from './pages/Volunteer';
import Donors from './pages/Donors';
import Gallery from './pages/Gallery';
import Media from './pages/Media';
import Reports from './pages/Reports';
import Disclosures from './pages/Disclosures';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminPanel from './pages/AdminPanel';

function PL({ children }) {
  return <><Navbar /><main>{children}</main><Footer /></>;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Toaster position="top-right" toastOptions={{ style: { fontFamily: 'Poppins', fontSize: '0.9rem' }}} />
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*" element={<AdminPanel />} />
          <Route path="/" element={<PL><Home /></PL>} />
          <Route path="/about" element={<PL><About /></PL>} />
          <Route path="/committee" element={<PL><Committee /></PL>} />
          <Route path="/projects" element={<PL><Projects /></PL>} />
          <Route path="/donate" element={<PL><Donate /></PL>} />
          <Route path="/volunteer" element={<PL><Volunteer /></PL>} />
          <Route path="/donors" element={<PL><Donors /></PL>} />
          <Route path="/gallery" element={<PL><Gallery /></PL>} />
          <Route path="/media" element={<PL><Media /></PL>} />
          <Route path="/reports" element={<PL><Reports /></PL>} />
          <Route path="/disclosures" element={<PL><Disclosures /></PL>} />
          <Route path="/contact" element={<PL><Contact /></PL>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
