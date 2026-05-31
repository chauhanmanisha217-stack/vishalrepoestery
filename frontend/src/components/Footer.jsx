import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - About */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-white">Pick My</span>
              <span className="text-[#F4B400]"> Trips</span>
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Creating unforgettable travel experiences across India. Your journey to discover India's most beautiful destinations starts here.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-[#F4B400] transition-all hover:scale-110"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-[#F4B400] transition-all hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-[#F4B400] transition-all hover:scale-110"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-[#25D366] transition-all hover:scale-110"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#F4B400]">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/visa" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  Visa Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Top Destinations */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#F4B400]">Top Destinations</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/himachal" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  Himachal Pradesh
                </Link>
              </li>
              <li>
                <Link to="/leh" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  Leh Ladakh
                </Link>
              </li>
              <li>
                <Link to="/spiti" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  Spiti Valley
                </Link>
              </li>
              <li>
                <Link to="/kashmir" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  Kashmir
                </Link>
              </li>
              <li>
                <Link to="/goa" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  Goa
                </Link>
              </li>
              <li>
                <Link to="/kerala" className="text-gray-300 hover:text-[#F4B400] transition-colors">
                  Kerala
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#F4B400]">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-[#F4B400] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">+91 98765 43210</p>
                  <p className="text-gray-300">+91 87654 32109</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-[#F4B400] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">info@pickmytrips.com</p>
                  <p className="text-gray-300">support@pickmytrips.com</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#F4B400] mt-1 flex-shrink-0" />
                <p className="text-gray-300">
                  123 Travel Street, New Delhi, India - 110001
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2026 Pick My Trips. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;