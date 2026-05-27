import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import CookieBanner from './CookieBanner';

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen text-slate-100">
    <Navbar />
    <main className="relative overflow-hidden">{children}</main>
    <Footer />
    <CookieBanner />
  </div>
);

export default Layout;
