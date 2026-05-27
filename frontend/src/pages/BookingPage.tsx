import { FormEvent, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/api';

const times = ['09:00', '11:00', '13:00', '15:00', '17:00'];

const BookingPage = () => {
  const [services, setServices] = useState<any[]>([]);
  const [form, setForm] = useState({ serviceId: '', date: '', time: '', notes: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/bookings/services').then((res) => setServices(res.data.services)).catch(() => {});
  }, []);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.serviceId || !form.date || !form.time) {
      toast.error('Please select service, date, and time.');
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem('webrix_token');
      if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;
      const response = await api.post('/bookings/checkout', { ...form });
      window.location.href = response.data.url;
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Unable to create booking session.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="space-y-3">
          <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm uppercase tracking-[0.3em] text-sky-300">Booking</span>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Schedule your consultation or support session.</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">Choose a service, pick a time, and secure your spot with a trusted Webrix Solutions meeting built for business success.</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <form onSubmit={handleSubmit} className="glass rounded-[2rem] border border-slate-800 p-8 shadow-glow">
            <div className="grid gap-6">
              <label className="space-y-2 text-sm text-slate-300">
                Service
                <select value={form.serviceId} onChange={(e) => handleChange('serviceId', e.target.value)} className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none">
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>{service.name}</option>
                  ))}
                </select>
              </label>

              <div className="grid gap-6 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-300">
                  Preferred Date
                  <input type="date" value={form.date} onChange={(e) => handleChange('date', e.target.value)} className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none" />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  Preferred Time
                  <select value={form.time} onChange={(e) => handleChange('time', e.target.value)} className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none">
                    <option value="">Choose a time</option>
                    {times.map((timeOption) => (
                      <option key={timeOption} value={timeOption}>{timeOption}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="space-y-2 text-sm text-slate-300">
                Notes
                <textarea value={form.notes} onChange={(e) => handleChange('notes', e.target.value)} rows={5} className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none" placeholder="Share any project details or technical challenges."></textarea>
              </label>

              <button type="submit" disabled={loading} className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60">
                {loading ? 'Preparing checkout...' : 'Reserve Your Session'}
              </button>
            </div>
          </form>

          <div className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-950/70 p-8 shadow-glow">
            <h2 className="text-2xl font-semibold text-white">Why book with Webrix?</h2>
            <ul className="space-y-4 text-slate-300">
              <li className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">Fast confirmation and premium Zoom consultation scheduling.</li>
              <li className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">Secure payment checkout with a deposit for trusted service delivery.</li>
              <li className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">Personalized support for websites, IT systems, and business technology optimization.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingPage;
