import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Il gestionale gira su un server in LAN: tablet cassa, camerieri e monitor
// reparto si collegano da altri device. Senza host esplicito Vite ascolta solo
// su 127.0.0.1 e la porta risulta "aperta" sul server ma irraggiungibile in rete.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // 0.0.0.0 — tutte le interfacce di rete
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: true,
  },
});
