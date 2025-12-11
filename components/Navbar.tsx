import React from 'react';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  return (
    <nav className="w-full py-4 px-6 md:px-12 glass-card fixed top-0 z-50 border-b border-white/20 dark:border-white/5">
      <div className="max-w-7xl mx-auto flex justify-center md:justify-start items-center">
        <div className="flex items-center gap-3">
          <Logo className="h-12 w-12" />
          <span className="font-display font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
            VINDAS
          </span>
        </div>
      </div>
    </nav>
  );
};