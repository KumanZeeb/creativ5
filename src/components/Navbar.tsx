import React, { useState } from 'react';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`bg-white/95 ${scrolled ? 'shadow-sm' : ''} text-neutral-800 backdrop-blur-md sticky top-0 z-50 border-b border-neutral-200 transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          <Link to="/">
            <div className="flex items-center">
              <img 
                src="/assets/logo.png"
                alt="Creativse Logo"
                className="h-6 md:h-8 w-auto transition-all duration-300" 
              />
            </div>
          </Link>
          
          <ul className="hidden md:flex gap-6 lg:gap-8 items-center">
            {['About', 'Events', 'Gallery', 'Awards', 'Gathering', 'Booth'].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item.toLowerCase()}`} 
                  className="group text-neutral-600 hover:text-amber-500 transition-colors font-medium tracking-wide text-sm flex items-center"
                >
                  {item}
                  <FiArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-neutral-600 group-hover:text-amber-500" />
                </a>
              </li>
            ))}
            <li>
              <button className="ml-4 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-medium hover:from-amber-600 hover:to-amber-700 transition-all rounded-sm shadow hover:shadow-amber-500/30">
                CONTACT
              </button>
            </li>
          </ul>

          <button 
            className="md:hidden text-amber-500 focus:outline-none p-1 hover:text-amber-500 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <FiX className="h-6 w-6" />
            ) : (
              <FiMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} bg-white/95 backdrop-blur-lg border-t border-neutral-200`}>
        <ul className="px-4 py-3 space-y-2">
          {['About', 'Events', 'Gallery', 'Awards', 'Gathering', 'Booth'].map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`} 
                className="block py-3 px-2 text-neutral-600 hover:text-amber-500 hover:bg-neutral-100 rounded-md transition-colors text-sm"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <button className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-medium rounded-md shadow hover:from-amber-600 hover:to-amber-700 transition-all">
              CONTACT
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;