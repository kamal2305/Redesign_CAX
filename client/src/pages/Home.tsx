
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="Modern architecture" 
          className="w-full h-full object-cover transition-opacity duration-1000 opacity-100 dark:opacity-60" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhXm_nxdIqAeelf8aoXsnMCGcn2hZcsGgD3nlzAaZrcfMNh62_Ky91lKuJv7TtYClPvTq_2-gwQziI99ucL0aVELtiubp9CmZv54c9igyOnGtBWAnU91_lkwejV1HLHjqDsHDaFF9kL5nGE0qBvYVl9kkBFmikMtmJGzo9VKfhiX1mVaNs7XsA-M1xfScCIG-TUgjQkDzxecT1o_4gU22zC0v8haSBu9dW4a19fkDlGHkowJ2xYBzB1dDkZzzB9NYmVzFRf89gTqM5" 
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-white/90 dark:from-background-dark/95 dark:via-background-dark/80 dark:to-background-dark/95"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto flex flex-col items-center">
        <div className="w-px h-12 sm:h-16 bg-primary mb-4 sm:mb-8 animate-pulse hidden md:block"></div>
        <h1 className="font-body font-light text-xl xs:text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-background-dark dark:text-white tracking-[0.15em] sm:tracking-[0.25em] md:tracking-[0.4em] leading-tight mb-4 sm:mb-6 uppercase">
          CREATE<span className="text-primary text-3xl xs:text-4xl sm:text-5xl md:text-7xl lg:text-8xl mx-1 sm:mx-2">X</span>ARC<span className="text-primary text-3xl xs:text-4xl sm:text-5xl md:text-7xl lg:text-8xl">H</span>ITECTS
        </h1>
        <p className="font-serif italic text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 tracking-wide sm:tracking-wider mb-8 sm:mb-12 px-2">
          — You dream, We create. —
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full justify-center px-4">
          <Link to="/about" className="group relative px-6 sm:px-10 py-3 sm:py-4 bg-primary text-background-dark font-bold uppercase tracking-widest text-xs sm:text-sm overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]">
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">About Us</span>
            <div className="absolute inset-0 bg-background-dark transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out"></div>
          </Link>
          <Link to="/contact" className="group px-6 sm:px-10 py-3 sm:py-4 border border-background-dark dark:border-primary text-background-dark dark:text-primary font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-background-dark hover:text-white dark:hover:bg-primary dark:hover:text-background-dark transition-all duration-300">
            Contact
          </Link>
        </div>
      </div>

      {/* Footer Info Bars */}
      <div className="absolute bottom-0 left-0 w-full z-20 px-4 sm:px-6 lg:px-12 py-4 sm:py-6 lg:py-8 flex flex-col sm:flex-row justify-between items-center sm:items-end md:items-center border-t border-gray-200/50 dark:border-white/5 backdrop-blur-sm bg-white/30 dark:bg-background-dark/30">
        <div className="mb-3 sm:mb-4 md:mb-0 text-center sm:text-left">
          <p className="font-serif text-gray-600 dark:text-gray-400 text-xs sm:text-sm md:text-base italic tracking-wide max-w-xs">
            "Sculpting the skyline of tomorrow."
          </p>
        </div>
        <div className="flex gap-6 sm:gap-8 lg:gap-12 text-center sm:text-right">
          <div className="flex flex-col items-center sm:items-end">
            <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-primary font-bold mb-1">Location</span>
            <span className="font-body text-xs sm:text-sm font-light text-gray-800 dark:text-gray-200 flex items-center gap-1">
              <span className="material-icons text-sm sm:text-base text-primary">location_on</span> Chennai, India
            </span>
          </div>
          <div className="flex flex-col items-center sm:items-end">
            <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-primary font-bold mb-1">Time</span>
            <span className="font-body text-xs sm:text-sm font-light text-gray-800 dark:text-gray-200 tabular-nums">
              {time}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
