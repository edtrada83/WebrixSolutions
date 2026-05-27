import { useEffect, useState } from 'react';
import api from '../lib/api';

const DashboardPage = () => {
  const [stats, setStats] = useState({ bookings: 0, messages: 0, customers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('webrix_token');
    if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;
    api.get('/admin/dashboard').then((res) => {
      setStats({ bookings: res.data.bookings.length, messages: res.data.messages.length, customers: res.data.users.length });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-3">
          <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm uppercase tracking-[0.3em] text-sky-300">Admin</span>
          <h1 className="text-4xl font-semibold text-white">Dashboard overview</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">View bookings, customers, messages, payments and portfolio activity from one secure admin panel.</p>
        </div>

        {loading ? (
          <div className="glass rounded-[2rem] border border-slate-800 p-10 text-center text-slate-300">Loading dashboard data…</div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="glass rounded-[2rem] border border-slate-800 p-8 shadow-glow">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Bookings</p>
              <p className="mt-4 text-4xl font-semibold text-white">{stats.bookings}</p>
            </div>
            <div className="glass rounded-[2rem] border border-slate-800 p-8 shadow-glow">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Messages</p>
              <p className="mt-4 text-4xl font-semibold text-white">{stats.messages}</p>
            </div>
            <div className="glass rounded-[2rem] border border-slate-800 p-8 shadow-glow">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Customers</p>
              <p className="mt-4 text-4xl font-semibold text-white">{stats.customers}</p>
            </div>
          </div>
        )}

        <div className="glass rounded-[2rem] border border-slate-800 p-8 shadow-glow">
          <h2 className="text-2xl font-semibold text-white">Admin notes</h2>
          <p className="mt-4 text-slate-300">Use the backend dashboard API to manage bookings, services, messages, payments, and portfolio content in a production deployment.</p>
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
