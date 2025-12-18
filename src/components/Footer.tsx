import { Activity, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImage from 'figma:asset/c4552bb69bb5a715c3bcd8e97d7e5b3cfd163068.png';

export function Footer() {
  return (
    <footer className="mt-32 backdrop-blur-[40px] bg-white/[0.02] border-t border-white/10 shadow-2xl shadow-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="mb-6">
              <img src={logoImage} alt="DENSTACK" className="h-6 w-auto opacity-90" />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Smart healthcare management platform for modern hospitals and clinics.
            </p>
          </div>

          <div>
            <h4 className="mb-6 text-white">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                Home
              </Link>
              <Link to="/products" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                Products
              </Link>
              <Link to="/about" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                About
              </Link>
              <Link to="/subscription" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                Subscription
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-white">Legal</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-white">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>connect@denstack.in</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-blue-400" />
                <span>+91 89438 65080</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>Trivandrum, Kerala, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-gray-500">
          © 2025 DENSTACK. All rights reserved.
        </div>
      </div>
    </footer>
  );
}