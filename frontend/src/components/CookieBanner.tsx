import { useEffect, useState } from 'react';

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('webrix_cookie_consent');
    if (!accepted) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('webrix_cookie_consent', 'accepted');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 rounded-3xl border border-slate-700 bg-slate-950/95 px-6 py-4 shadow-glow backdrop-blur-xl sm:max-w-3xl sm:mx-auto">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-300">We use cookies to improve site performance and deliver a polished browsing experience. By continuing, you agree to our cookie policy.</p>
        </div>
        <button onClick={accept} className="inline-flex rounded-full bg-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
          Accept cookies
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
