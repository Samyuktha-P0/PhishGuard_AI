import React from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function MainLayout({ activeSection, onNavigateSection, children }) {
  return (
    <div className="bg-cyber-grid flex min-h-screen flex-col bg-navy-950 text-slate-100">
      <Navbar activeSection={activeSection} onNavigateSection={onNavigateSection} />
      <main className="flex-1">{children}</main>
      <Footer onNavigateSection={onNavigateSection} />
    </div>
  );
}
