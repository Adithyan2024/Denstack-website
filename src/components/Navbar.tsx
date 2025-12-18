import { Activity } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoImage from 'figma:asset/c4552bb69bb5a715c3bcd8e97d7e5b3cfd163068.png';

export function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Subscription', path: '/subscription' },
    { name: 'Patient Register', path: '/patient-register' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-[40px] bg-gradient-to-r from-white/[0.12] via-blue-400/[0.15] to-purple-400/[0.12] border-b border-white/20 shadow-2xl shadow-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center group">
            <img src={logoImage} alt="DENSTACK" className="h-6 w-auto transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-all duration-300 relative px-3 py-2 ${
                  location.pathname === link.path
                    ? 'text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 rounded-full shadow-lg shadow-blue-400/50" />
                )}
              </Link>
            ))}
          </div>

          <div className="md:hidden">
            <select
              value={location.pathname}
              onChange={(e) => window.location.href = e.target.value}
              className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-xl text-sm text-gray-200 font-medium transition-all hover:bg-white/10"
            >
              {navLinks.map((link) => (
                <option key={link.path} value={link.path}>
                  {link.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
}