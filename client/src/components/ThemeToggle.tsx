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
      className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/10 bg-white/90 text-charcoal shadow-lg backdrop-blur-xl transition-all hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-surface-dark/90 dark:text-cream group active:scale-95"
      aria-label="Toggle theme"
    >
      <span className="material-icons dark:hidden text-xl group-hover:rotate-12 transition-transform">dark_mode</span>
      <span className="material-icons hidden dark:block text-xl group-hover:rotate-12 transition-transform text-accent">light_mode</span>
    </button>
  );
};

export default ThemeToggle;
