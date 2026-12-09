import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

import { fileURLToPath, URL } from 'node:url';
export default defineConfig({
  base: './',
  plugins: [vue({template:{compilerOptions:{compatConfig:{MODE:2}}}})],
  resolve: {alias: {'vue':'@vue/compat','@':fileURLToPath(new URL('./src', import.meta.url))}, extensions:['.mjs','.js','.ts','.jsx','.tsx','.json','.vue']},
  build: {},
  test:{globals:true,environment:'jsdom',exclude:['**/node_modules/**','**/dist/**','**/messy-code/**']}
});
