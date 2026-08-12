import React from 'react';
import { Cursor } from '../ui/Cursor';
import { useLenis } from '../../hooks/useLenis';
import { SEO } from '../common/SEO';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  // Initialize smooth scroll
  useLenis();

  return (
    <>
      <SEO />
      <Cursor />

      <main id="main-content" className="relative z-10">
        {children}
      </main>

      {/* Grid Overlay for Visual Alignment */}
      <div className="pointer-events-none fixed inset-0 z-[100] grid grid-cols-4 gap-4 px-[var(--container-padding)] md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="h-full border-x border-[var(--glass-border)] opacity-0 md:opacity-[0.02]" />
        ))}
      </div>
    </>
  );
};
