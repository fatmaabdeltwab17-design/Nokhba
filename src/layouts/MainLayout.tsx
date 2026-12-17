import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { GoldCursorFollower } from '../components/GoldCursorFollower';
import { Navbar } from '../components/Navbar';
import { ScrollProgressLine } from '../components/ScrollProgressLine';
import { WhatsAppFloat } from '../components/WhatsAppFloat';

export function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--text-primary)]">
      <ScrollProgressLine />
      <GoldCursorFollower />
      <Navbar />
      <main className="flex-1">
        <div key={pathname} className="reveal-section">
          <Outlet />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
