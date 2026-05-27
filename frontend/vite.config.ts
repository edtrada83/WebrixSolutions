import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import selfsigned from 'selfsigned';

const attrs = [{ name: 'commonName', value: 'localhost' }];
const pems = selfsigned.generate(attrs, { days: 365, keySize: 2048 });

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5173,
    https: {
      key: pems.private,
      cert: pems.cert,
    },
  },
  preview: {
    host: 'localhost',
    port: 4173,
    https: {
      key: pems.private,
      cert: pems.cert,
    },
  },
});
