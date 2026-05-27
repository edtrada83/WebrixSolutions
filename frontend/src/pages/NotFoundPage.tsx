import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <section className="flex min-h-[70vh] items-center justify-center px-6 py-16 text-center sm:px-10 lg:px-16">
    <div className="glass rounded-[2rem] border border-slate-800 p-10 shadow-glow">
      <h1 className="text-6xl font-semibold text-white">404</h1>
      <p className="mt-4 text-xl text-slate-300">Page not found. Return to the homepage to continue exploring.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-sky-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
        Back Home
      </Link>
    </div>
  </section>
);

export default NotFoundPage;
