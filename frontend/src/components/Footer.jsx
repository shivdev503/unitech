import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/25 mt-20">
      <div className="max-w-[1400px] mx-auto px-[7.6923%] py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-semibold mb-4" style={{ color: '#00FFD1' }}>
              SecureTech
            </div>
            <p className="text-white/85 text-base leading-relaxed">
              Protecting your digital infrastructure with expert support and advanced technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-white/85 hover:text-[#00FFD1] transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/85 hover:text-[#00FFD1] transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/85 hover:text-[#00FFD1] transition-colors duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/85 hover:text-[#00FFD1] transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/85">
                <Phone size={18} className="mt-1 flex-shrink-0" style={{ color: '#00FFD1' }} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 text-white/85">
                <Mail size={18} className="mt-1 flex-shrink-0" style={{ color: '#00FFD1' }} />
                <span>support@securetech.com</span>
              </li>
              <li className="flex items-start gap-2 text-white/85">
                <MapPin size={18} className="mt-1 flex-shrink-0" style={{ color: '#00FFD1' }} />
                <span>123 Tech Street, Silicon Valley, CA 94025</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-[#00FFD1] hover:text-black transition-all duration-400"
                style={{ borderRadius: '0px' }}
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-[#00FFD1] hover:text-black transition-all duration-400"
                style={{ borderRadius: '0px' }}
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-[#00FFD1] hover:text-black transition-all duration-400"
                style={{ borderRadius: '0px' }}
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/25 mt-12 pt-8 text-center">
          <p className="text-white/85 text-base">
            © {new Date().getFullYear()} SecureTech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;