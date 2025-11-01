import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = ({ onEnquireClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-cyan-500/10' : 'bg-transparent'
      }`}
      style={{ height: '80px' }}
    >
      <div className="max-w-[1400px] mx-auto px-[7.6923%] h-full flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <div className="text-2xl font-semibold" style={{ color: '#00FFD1' }}>
            SecureTech
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-lg font-normal transition-colors duration-300 ${
                location.pathname === link.path
                  ? 'text-[#6FD2C0]'
                  : 'text-[#4D4D4D] hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button
            onClick={onEnquireClick}
            className="bg-[#00FFD1] text-black hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] font-medium px-6"
            style={{ borderRadius: '0px', minHeight: '56px' }}
          >
            Enquire Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/98 backdrop-blur-md border-t border-white/25">
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg font-normal transition-colors duration-300 ${
                  location.pathname === link.path
                    ? 'text-[#6FD2C0]'
                    : 'text-[#4D4D4D] hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                onEnquireClick();
              }}
              className="bg-[#00FFD1] text-black hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] font-medium w-full"
              style={{ borderRadius: '0px', minHeight: '56px' }}
            >
              Enquire Now
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;