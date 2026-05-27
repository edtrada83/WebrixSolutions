import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Commerce Cloud Launch',
    summary: 'A conversion-focused website for a premium retailer with integrated booking and analytics.',
    tech: 'React, Tailwind, Stripe',
    link: '#',
  },
  {
    title: 'IT Support Portal',
    summary: 'Remote ticketing and support workflows for a fast-growing consulting firm.',
    tech: 'Express, PostgreSQL, React',
    link: '#',
  },
  {
    title: 'Startup Brand Website',
    summary: 'A modern landing page for a B2B SaaS company with targeted CTA flows.',
    tech: 'Vite, Framer Motion, Tailwind',
    link: '#',
  },
];

const PortfolioPage = () => (
  <section className="px-6 py-16 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="space-y-4">
        <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm uppercase tracking-[0.3em] text-sky-300">Portfolio</span>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">Recent projects built for growth.</h1>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">Showcasing polished websites, business tools, and technical builds that deliver measurable results.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <motion.article whileHover={{ y: -8 }} className="glass rounded-[2rem] border border-slate-800 p-8 shadow-glow" key={project.title}>
            <div className="h-48 rounded-3xl bg-slate-800" />
            <h2 className="mt-6 text-2xl font-semibold text-white">{project.title}</h2>
            <p className="mt-4 text-slate-300">{project.summary}</p>
            <div className="mt-5 flex items-center justify-between text-slate-400">
              <span className="text-sm">{project.tech}</span>
              <a href={project.link} className="text-sky-300 hover:text-sky-200">View case</a>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="glass rounded-[2rem] border border-slate-800 p-10 shadow-glow">
        <h2 className="text-3xl font-semibold text-white">Testimonials</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            { quote: 'Fast, professional results that helped our business grow.', author: 'Mia, Retail Founder' },
            { quote: 'Webrix solved our network issues and made booking simple.', author: 'Ethan, Operations Lead' },
          ].map((item) => (
            <div key={item.author} className="rounded-3xl bg-slate-900/80 p-6 text-slate-300">
              <p className="text-lg">“{item.quote}”</p>
              <p className="mt-4 text-sm text-slate-500">— {item.author}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default PortfolioPage;
