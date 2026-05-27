import { motion } from 'framer-motion';
import { ArrowRight, Clock3, Globe2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => (
  <section className="relative overflow-hidden px-6 py-16 sm:px-10 lg:px-16">
    <div className="absolute inset-0 bg-hero-gradient opacity-60" />
    <div className="relative mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-2xl space-y-8">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex rounded-full border border-sky-500/30 bg-slate-900/80 px-4 py-2 text-sm text-sky-300"
        >
          Trusted technology solutions for modern businesses
        </motion.span>

        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          Modern Web & IT Solutions for Businesses
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl text-lg leading-8 text-slate-300">
          Helping businesses build, grow, and troubleshoot with confidence through premium website development, IT support, and remote consulting.
        </motion.p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link to="/booking" className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
            Book a Consultation <ArrowRight size={18} />
          </Link>
          <Link to="/services" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-8 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-300">
            View Services
          </Link>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass relative rounded-[2rem] border border-slate-800 p-8 shadow-glow sm:w-[520px]"
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Fast support</p>
            <h2 className="text-3xl font-semibold text-white">Business IT, Website & Support</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: <Globe2 />, label: 'Web Development' },
              { icon: <ShieldCheck />, label: 'Secure Systems' },
              { icon: <Clock3 />, label: '24/7 Support' },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl bg-slate-950/80 p-5">
                <div className="flex items-center gap-3 text-sky-300">{item.icon}</div>
                <p className="mt-3 text-sm text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>

    <section className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {[
        { title: 'Custom websites', detail: 'Premium landing pages, SaaS platforms, and portfolio websites.' },
        { title: 'Remote troubleshooting', detail: 'Fast issue resolution for hardware, network, and software problems.' },
        { title: 'Zoom consultations', detail: 'Book live technical strategy sessions with expert guidance.' },
        { title: 'Business IT setup', detail: 'Managed technology configurations built for growth and reliability.' },
      ].map((card) => (
        <motion.article key={card.title} whileHover={{ y: -6 }} className="glass rounded-3xl p-6 border border-slate-800 shadow-glow">
          <h3 className="text-xl font-semibold text-white">{card.title}</h3>
          <p className="mt-3 text-slate-300">{card.detail}</p>
        </motion.article>
      ))}
    </section>
  </section>
);

export default HomePage;
