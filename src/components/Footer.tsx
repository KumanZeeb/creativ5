import { FiInstagram, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-neutral-200 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <img 
              src="/assets/logo.png"
              alt="creative5 Logo"
              className="h-10 w-auto mb-4" 
            />
            <p className="text-neutral-600 text-sm leading-relaxed">
              Percayakan momen berharga Anda kepada kami, dan biarkan kami menjadi bagian dari cerita kesuksesan Anda. Bersama, kita akan menciptakan acara yang menginspirasi, menghibur, dan membawa dampak positif bagi setiap orang yang terlibat.
            </p>
            <p className="text-neutral-600 text-sm leading-relaxed font-bold pt-6">
              “Event terbaik dimulai dari tangan yang terpercaya.”
            </p>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Mari wujudkan acara impian Anda bersama kami!
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-sans text-neutral-900 text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {['Event Planning', 'Booth Production', 'Corporate Gatherings', 'Award Ceremonies'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-neutral-600 hover:text-neutral-900 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-sans text-neutral-900 text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {['About Us', 'Our Team', 'Testimonials', 'Careers'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-neutral-600 hover:text-neutral-900 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-neutral-900 text-lg mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                <FiInstagram className="h-5 w-5" />
              </a>
              <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                <FiTwitter className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                <FiLinkedin className="h-5 w-5" />
              </a>
              <a href="mailto:mega@limacahaya.com" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                <FiMail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-neutral-600 text-sm">
              hocking@limacahaya.com<br />
              08226053330
            </p>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="pt-6 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-500 text-sm mb-4 md:mb-0">
            © {currentYear} creative5. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-neutral-500 hover:text-neutral-900 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-neutral-500 hover:text-neutral-900 text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
