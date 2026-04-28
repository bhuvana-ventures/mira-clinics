import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Clinic Branding */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">
                M
              </div>
              <span className="text-xl font-bold text-blue-900">Mira Clinics</span>
            </Link>
            <p className="text-gray-600 max-w-xs">
              Specialized care with a patient-first approach. Advanced treatments for digestive health and more.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-blue-900 font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center gap-2">
                <span className="text-blue-600">📞</span>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">📧</span>
                <span>info@miraclinics.com</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">📍</span>
                <span>Annanagar, Chennai - 600040</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-blue-900 font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-gray-600">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-blue-600 transition-colors">Our Services</Link>
              </li>
              <li>
                <Link href="#appointment" className="hover:text-blue-600 transition-colors">Book Appointment</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm" suppressHydrationWarning>
            © {new Date().getFullYear()} Mira Clinics Chennai. All rights reserved. Professional healthcare services.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
