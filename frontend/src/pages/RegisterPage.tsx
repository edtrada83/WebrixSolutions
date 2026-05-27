import { FormEvent, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../lib/api';

const RegisterPage = () => {
  const [data, setData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/auth/register', data);
      localStorage.setItem('webrix_token', response.data.token);
      localStorage.setItem('webrix_user', JSON.stringify(response.data.user));
      toast.success('Account created');
      setRegistered(true);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (registered) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-md rounded-[2rem] border border-slate-800 bg-slate-950/80 p-10 shadow-glow">
        <h1 className="text-3xl font-semibold text-white">Create your admin account</h1>
        <p className="mt-3 text-slate-300">Register to manage bookings, messages, and portfolio work.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <label className="block text-sm text-slate-300">
            Name
            <input value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none" required />
          </label>
          <label className="block text-sm text-slate-300">
            Email
            <input type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none" required />
          </label>
          <label className="block text-sm text-slate-300">
            Password
            <input type="password" value={data.password} onChange={(e) => setData({ ...data, password: e.target.value })} className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none" required minLength={8} />
          </label>
          <button type="submit" disabled={loading} className="w-full rounded-full bg-sky-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60">
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>
        <p className="mt-4 text-sm text-slate-500">Already have an account? <Link to="/login" className="text-sky-300 hover:text-sky-200">Login</Link></p>
      </div>
    </section>
  );
};

export default RegisterPage;
