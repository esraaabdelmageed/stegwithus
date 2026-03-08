import { Shield, Home, Eye, EyeOff, HelpCircle, Lock, Menu, X } from 'lucide-react';
import { Link, useLocation,} from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navLinks = [
    { name: 'Home', path: '/', icon: Home, type: 'link' },
    { name: 'Hide', path: '/hide', icon: EyeOff, type: 'button' },
    { name: 'Recover', path: '/recover', icon: Eye, type: 'button' },
    { name: 'Help', path: '/help', icon: HelpCircle, type: 'link' },
  ];

  // Close menu when location changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <nav className="sticky top-0 z-50 w-full bg-navy-950/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2 bg-accent rounded-xl shadow-[0_0_20px_rgba(0,163,255,0.4)]">
              <Shield className="w-6 h-6 text-white fill-white/20" />
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              StegWithUS
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              
              if (link.type === 'button') {
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      "flex items-center gap-2 text-sm font-medium px-5 py-2 rounded-xl border transition-all",
                      isActive 
                        ? "bg-accent/20 border-accent text-accent" 
                        : "border-accent/20 text-accent hover:border-accent/50 hover:bg-accent/5"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {link.name}
                  </Link>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent",
                    isActive ? "text-accent" : "text-slate-400"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-navy-950 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                      isActive 
                        ? "bg-accent/10 text-accent border border-accent/20" 
                        : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{link.name}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-navy-900 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-accent" />
              <span className="text-xl font-bold text-white">StegWithUS</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Advanced AI-powered steganography for complete digital anonymity. Hide images in plain sight with absolute security. No tracking, no identification.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="text-sm text-slate-400 hover:text-accent transition-colors">Home</Link></li>
                <li><Link to="/hide" className="text-sm text-slate-400 hover:text-accent transition-colors">Hide Image</Link></li>
                <li><Link to="/recover" className="text-sm text-slate-400 hover:text-accent transition-colors">Recover Image</Link></li>
                <li><Link to="/help" className="text-sm text-slate-400 hover:text-accent transition-colors">Help Center</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-slate-400 hover:text-accent transition-colors">Documentation</a></li>
                <li><a href="#" className="text-sm text-slate-400 hover:text-accent transition-colors">AI Technology</a></li>
                <li><a href="#" className="text-sm text-slate-400 hover:text-accent transition-colors">Security Audit</a></li>
                <li><a href="#" className="text-sm text-slate-400 hover:text-accent transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Security</h4>
            <div className="flex items-center gap-3 text-slate-400">
              <Lock className="w-5 h-5 text-accent" />
              <span className="text-sm">Zero-Knowledge Platform</span>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              We do not collect user data or social identities. Your privacy is our core mission.
            </p>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} StegWithUS. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="text-xs text-slate-500 hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-slate-500 hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-500 hover:text-accent transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
