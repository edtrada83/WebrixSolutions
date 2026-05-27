import { Award, Briefcase, Sparkles } from 'lucide-react';

const reasons = [
  { icon: <Sparkles size={24} />, title: 'Premium delivery', description: 'Designs with polish, reliability, and modern motion for every project.' },
  { icon: <Briefcase size={24} />, title: 'Business-first', description: 'Technology solutions aligned to your growth, operations, and customer experience.' },
  { icon: <Award size={24} />, title: 'Trusted support', description: 'Responsive IT and troubleshooting services for busy teams and entrepreneurs.' },
];

const AboutPage = () => (
  <section className="px-6 py-16 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-6xl space-y-10">
      <div className="space-y-4">
        <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm uppercase tracking-[0.3em] text-sky-300">About</span>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">Why Webrix Solutions is the right partner.</h1>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">We build technology experiences that support modern business needs with clarity, security, and a premium client-first mindset.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="glass rounded-[2rem] border border-slate-800 p-10 shadow-glow">
          <h2 className="text-3xl font-semibold text-white">Our mission</h2>
          <p className="mt-6 text-slate-300">Deliver premium website development, IT support, and technical consulting that helps small businesses operate with confidence and professionalism.</p>
          <div className="mt-8 space-y-4 text-slate-300">
            <p><strong>Years of experience</strong> in web systems and business IT operations.</p>
            <p><strong>Client-centered strategy</strong> built on trust, transparency, and measurable results.</p>
            <p><strong>Tech-first approach</strong> with modern tooling, secure workflows, and polished production readiness.</p>
          </div>
        </div>

        <div className="space-y-6">
          {reasons.map((item) => (
            <div key={item.title} className="glass rounded-3xl border border-slate-800 p-6 shadow-glow">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-sky-300">{item.icon}</div>
              <h3 className="mt-4 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutPage;
