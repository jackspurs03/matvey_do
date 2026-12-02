import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages отдаёт проект-страницу по адресу https://<user>.github.io/matvey_do/,
// поэтому все ассеты должны собираться с этим префиксом.
export default defineConfig({
  base: '/matvey_do/',
  plugins: [react()],
  server: { port: 5173 },
});
