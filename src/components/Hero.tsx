import React from 'react';
import { Link } from "react-router-dom";

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-neutral-900">
      {/* Optimized Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/begron.jpg"
          alt="Luxury Event Background"
          className="w-full h-full object-cover object-center"
          style={{ 
            filter: 'grayscale(100%) contrast(110%) brightness(0.6)',
            mixBlendMode: 'multiply'
          }}
        />
        
        {/* Enhanced gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/70 via-neutral-900/50 to-neutral-900/60"></div>
        
        {/* Subtle texture */}
        <div className="absolute inset-0 opacity-10 bg-[url('/assets/luxury-pattern.png')] bg-repeat"></div>
      </div>

      {/* Compact Content */}
      <div className="relative z-20 w-full px-5 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white">
          <span className="block text-lg md:text-xl lg:text-2xl mb-2 tracking-wider text-amber-400">
            WE CREATE
          </span>
          <span className="text-amber-500">
            Exclusive Experiences
          </span>
        </h1>

        <p className="text-sm md:text-base max-w-xs md:max-w-md mx-auto mb-6 text-neutral-200 leading-tight">
          Professional event organizer for memorable and successful events of all scales.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/gallery" className="flex-1 sm:flex-none">
            <button className="w-full sm:w-auto px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-neutral-900 rounded font-medium tracking-wide transition-all text-sm">
              VIEW GALLERY
            </button>
          </Link>
          <button className="flex-1 sm:flex-none w-full sm:w-auto px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded font-medium tracking-wide transition-all border border-white/20 text-sm">
            LEARN MORE
          </button>
        </div>
      </div>

      {/* Compact Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;