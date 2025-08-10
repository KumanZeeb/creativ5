import { FaWhatsapp } from 'react-icons/fa';

const FloatingWhatsApp = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <a 
        href="https://wa.me/6287888557116" 
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 text-neutral-900 shadow-xl hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 transform hover:scale-105"
        aria-label="Chat via WhatsApp"
      >
        <FaWhatsapp className="text-2xl transition-transform group-hover:rotate-12" />
        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-amber-50 text-xs font-bold text-amber-900 shadow-sm">
          !
        </span>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;