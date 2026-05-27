export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 20px 60px rgba(59, 130, 246, 0.25)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(56,189,248,0.25), transparent 50%), radial-gradient(circle at bottom right, rgba(59,130,246,0.18), transparent 45%)',
      },
    },
  },
  plugins: [],
};
