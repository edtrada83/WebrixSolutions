import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-slate-800 bg-slate-950/90 px-6 py-10 text-slate-300">
    <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:justify-between lg:items-start">
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Webrix Solutions</h2>
        <p className="max-w-xl text-sm text-slate-400">
          Modern web, IT, and consulting services for startups, small businesses, and entrepreneurs.
        </p>
        <div className="flex items-center gap-3 text-slate-300">
          <Mail size={18} /> hello@webrixsolutions.com
        </div>
        <div className="flex items-center gap-3 text-slate-300">
          <Phone size={18} /> (555) 012-3456
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <h3 className="text-sm uppercase tracking-[0.2em] text-slate-500">Quick links</h3>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li>Services</li>
            <li>Booking</li>
            <li>Portfolio</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-[0.2em] text-slate-500">Follow us</h3>
          <div className="mt-4 flex items-center gap-4 text-slate-300">
            <a href="#" className="transition hover:text-sky-300"><Github size={20} /></a>
            <a href="#" className="transition hover:text-sky-300"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} Webrix Solutions. Designed for modern business growth.
    </div>
  </footer>
);

export default Footer;
