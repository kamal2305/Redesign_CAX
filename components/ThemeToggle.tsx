
import React, { useEffect, useState } from 'react';

const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    // Load saved theme or default to dark
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) {
        return saved === 'dark';
      }
      // Check system preference
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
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
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-white dark:bg-surface-dark text-background-dark dark:text-primary shadow-xl hover:shadow-2xl transition-all border border-gray-200 dark:border-white/10 group active:scale-90"
      aria-label="Toggle theme"
    >
      <span className="material-icons dark:hidden group-hover:rotate-45 transition-transform">dark_mode</span>
      <span className="material-icons hidden dark:block group-hover:rotate-45 transition-transform">light_mode</span>
    </button>
  );
};

export default ThemeToggle;
