import React, { useState, useEffect } from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DepartmentsPage from './pages/DepartmentsPage';
import DoctorsPage from './pages/DoctorsPage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import FaqsPage from './pages/FaqsPage';
import CareersPage from './pages/CareersPage';
import LocationPage from './pages/LocationPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Auto-scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleNavigate = (pageId) => setCurrentPage(pageId);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onBookClick={handleOpenModal} />;
      case 'about':
        return <AboutPage onBookClick={handleOpenModal} />;
      case 'departments':
        return <DepartmentsPage onBookClick={handleOpenModal} />;
      case 'doctors':
        return <DoctorsPage onBookClick={handleOpenModal} />;
      case 'services':
        return <ServicesPage onBookClick={handleOpenModal} />;
      case 'gallery':
        return <GalleryPage />;
      case 'contact':
        return <ContactPage />;
      case 'faqs':
        return <FaqsPage onBookClick={handleOpenModal} />;
      case 'careers':
        return <CareersPage />;
      case 'location':
        return <LocationPage onBookClick={handleOpenModal} />;
      default:
        return <HomePage onBookClick={handleOpenModal} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased font-sans">
      {/* Top Header */}
      <TopBar onNavigate={handleNavigate} />

      {/* Main Navigation */}
      <Navbar activePage={currentPage} onNavigate={handleNavigate} onBookClick={handleOpenModal} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Interactive Modal */}
      <AppointmentModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
}
