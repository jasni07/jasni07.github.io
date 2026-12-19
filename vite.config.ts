import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset paths relative, so the build works on
// jasni07.github.io or any subfolder without changes.
export default defineConfig({
  plugins: [react()],
  base: './',
});
