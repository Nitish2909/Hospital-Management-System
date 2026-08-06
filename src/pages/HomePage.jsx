import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Departments from '../components/Departments';
import StatsBanner from '../components/StatsBanner';
import AppointmentSection from '../components/AppointmentSection';

export default function HomePage({ onBookClick }) {
  return (
    <div>
      <Hero onBookClick={onBookClick} />
      <Features />
      <Departments onBookClick={onBookClick} />
      <StatsBanner />
      <AppointmentSection />
    </div>
  );
}
