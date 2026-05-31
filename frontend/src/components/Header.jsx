import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Visa', path: '/visa' },
    { label: 'Himachal', path: '/himachal' },
    { label: 'Leh', path: '/leh' },
    { label: 'Spiti', path: '/spiti' },
    { label: 'Kashmir', path: '/kashmir' },
    { label: 'Rajasthan', path: '/rajasthan' },
    { label: 'Kerala', path: '/kerala' },
    { label: 'Goa', path: '/goa' },
    { label: 'Uttrakhand', path: '/uttrakhand' },
    { label: 'Contact Us', path: '/contact' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">
              <span className={`${isScrolled ? 'text-[#0F4C81]' : 'text-white'} transition-colors`}>
                Pick My
              </span>
              <span className="text-[#F4B400]"> Trips</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-[#F4B400] ${
                  location.pathname === item.path
                    ? 'text-[#F4B400]'
                    : isScrolled
                    ? 'text-gray-700'
                    : 'text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="outline"
              className={`border-2 ${
                isScrolled
                  ? 'border-[#0F4C81] text-[#0F4C81] hover:bg-[#0F4C81] hover:text-white'
                  : 'border-white text-white hover:bg-white hover:text-[#0F4C81]'
              } transition-all`}
              onClick={() => window.location.href = '/contact'}
            >
              Book Now
            </Button>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:scale-110 transition-transform"
            >
              <Phone className="w-6 h-6" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white/98 backdrop-blur-lg absolute top-20 left-0 right-0 shadow-xl border-t">
            <nav className="flex flex-col py-4">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-6 py-3 text-sm font-medium transition-colors hover:bg-gray-100 ${
                    location.pathname === item.path
                      ? 'text-[#F4B400] bg-gray-50'
                      : 'text-gray-700'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-6 py-4 space-y-3">
                <Button
                  className="w-full bg-[#0F4C81] hover:bg-[#0F4C81]/90 text-white"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.location.href = '/contact';
                  }}
                >
                  Book Now
                </Button>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 text-[#25D366] hover:underline"
                >
                  <Phone className="w-5 h-5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;