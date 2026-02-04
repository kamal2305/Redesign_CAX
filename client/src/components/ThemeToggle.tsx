import React, { useEffect, useState } from 'react';

const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    // Load saved theme or default to light for this design
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) {
        return saved === 'dark';
      }
      // Check system preference
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-white dark:bg-surface-dark text-charcoal dark:text-cream shadow-lg hover:shadow-xl hover:scale-110 transition-all border border-charcoal/10 dark:border-cream/10 flex items-center justify-center group active:scale-95"
      aria-label="Toggle theme"
    >
      <span className="material-icons dark:hidden text-xl group-hover:rotate-12 transition-transform">dark_mode</span>
      <span className="material-icons hidden dark:block text-xl group-hover:rotate-12 transition-transform text-accent">light_mode</span>
    </button>
  );
};

export default ThemeToggle;
