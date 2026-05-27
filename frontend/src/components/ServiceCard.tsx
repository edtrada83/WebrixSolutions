import { motion } from 'framer-motion';
import { ServiceItem } from '../types';

const ServiceCard = ({ service }: { service: ServiceItem }) => (
  <motion.article
    whileHover={{ y: -8 }}
    className="glass rounded-3xl border border-slate-800 p-7 shadow-glow"
  >
    <h3 className="text-xl font-semibold text-white">{service.name}</h3>
    <p className="mt-4 text-slate-300">{service.description}</p>
    <div className="mt-6 flex items-center justify-between gap-4">
      <span className="text-sky-300">${service.price.toFixed(0)}+</span>
      <span className="rounded-full bg-slate-900 px-3 py-1 text-sm text-slate-300">{service.estimate || '1–2 weeks'}</span>
    </div>
    <button className="mt-6 w-full rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
      Book Now
    </button>
  </motion.article>
);

export default ServiceCard;
