import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/api';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', form);
      toast.success('Message sent. We will follow up shortly.');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Unable to send message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm uppercase tracking-[0.3em] text-sky-300">Contact</span>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Reach out for a free consultation.</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">Send your project details, request support, or schedule a strategy call with Webrix Solutions.</p>

          <div className="space-y-4 rounded-[2rem] border border-slate-800 bg-slate-950/80 p-8 shadow-glow">
            <p className="text-slate-300">Prefer direct contact?</p>
            <p className="text-slate-100">Email: hello@webrixsolutions.com</p>
            <p className="text-slate-100">Phone: (555) 012-3456</p>
            <div className="mt-4 flex items-center gap-4 text-slate-300">
              <span className="rounded-full bg-slate-900 px-4 py-2">LinkedIn</span>
              <span className="rounded-full bg-slate-900 px-4 py-2">GitHub</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-[2rem] border border-slate-800 p-8 shadow-glow">
          <div className="space-y-6">
            <label className="block text-sm text-slate-300">
              Name
              <input value={form.name} onChange={(e) => handleChange('name', e.target.value)} className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none" required />
            </label>
            <label className="block text-sm text-slate-300">
              Email
              <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none" required />
            </label>
            <label className="block text-sm text-slate-300">
              Phone
              <input value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none" />
            </label>
            <label className="block text-sm text-slate-300">
              Message
              <textarea value={form.message} onChange={(e) => handleChange('message', e.target.value)} rows={5} className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none" required />
            </label>
            <button type="submit" disabled={loading} className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60">
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactPage;
