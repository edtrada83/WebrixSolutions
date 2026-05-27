import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Booking', path: '/booking' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
  { label: 'About', path: '/about' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-slate-100">
          <div className="rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 p-2 shadow-glow">
            <span className="text-sm font-bold">W</span>
          </div>
          Webrix Solutions
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`transition hover:text-sky-300 ${location.pathname === item.path ? 'text-sky-300' : 'text-slate-300'}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/login"
            className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 transition hover:border-sky-400 hover:text-sky-300"
          >
            Admin Login
          </Link>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            className="rounded-full border border-slate-700 bg-slate-900 p-2 text-slate-100"
            aria-label="Toggle theme"
          >
            {darkMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button type="button" onClick={() => setOpen((prev) => !prev)} className="rounded-full bg-slate-900 p-2 text-slate-100">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="border-t border-slate-800 bg-slate-950/95 px-6 pb-6 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path} className="text-slate-300 hover:text-sky-300" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link to="/login" className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100">
              Admin Login
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
