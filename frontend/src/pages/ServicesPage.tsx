import ServiceCard from '../components/ServiceCard';
import { motion } from 'framer-motion';

const services = [
  {
    id: 1,
    name: 'Website Development',
    description: 'Custom business websites, landing pages, and branded web experiences that convert visitors into clients.',
    price: 1999,
    estimate: '2–4 weeks',
  },
  {
    id: 2,
    name: 'IT Support',
    description: 'Managed technology support for teams, remote workers, and fast issue resolution across devices.',
    price: 149,
    estimate: 'Monthly plans',
  },
  {
    id: 3,
    name: 'Remote Troubleshooting',
    description: 'Remote diagnostics, optimization, and repair for Windows, macOS, networking, and software.',
    price: 129,
    estimate: '1–3 hours',
  },
  {
    id: 4,
    name: 'Zoom Technical Consulting',
    description: 'One-on-one strategy sessions for operations, IT planning, and digital transformation.',
    price: 179,
    estimate: '60 min',
  },
  {
    id: 5,
    name: 'Business Technology Setup',
    description: 'Installations, network configuration, and device library setup for business continuity.',
    price: 1099,
    estimate: '1–2 days',
  },
  {
    id: 6,
    name: 'PC Repair & Optimization',
    description: 'System cleanups, speed boosts, and hardware recommendations for sustained performance.',
    price: 99,
    estimate: 'Same day',
  },
];

const ServicesPage = () => (
  <section className="px-6 py-16 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="space-y-4">
        <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm uppercase tracking-[0.3em] text-sky-300">Services</span>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">Premium service packages designed for businesses.</h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-300">From full website builds to urgent IT support and consulting calls, Webrix Solutions provides the service you need with clarity and confidence.</p>
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </motion.div>
    </div>
  </section>
);

export default ServicesPage;
