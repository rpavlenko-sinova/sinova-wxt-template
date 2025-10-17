import { defineConfig } from 'wxt';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { getBuildName } from './build/build';

// See https://wxt.dev/api/config.html
export default defineConfig({
  outDir: 'dist',
  srcDir: 'src',
  modules: ['@wxt-dev/module-react'],
  manifest: {
    permissions: ['storage'],
  },

  hooks: {
    'build:done'(wxt: any, output: any) {
      const mode = process.env.NODE_ENV === 'production' ? 'prod' : 'dev';
      const zipName = getBuildName(mode);
      const outputDir = path.resolve(wxt.config.outDir);
      const zipPath = path.resolve('dist', zipName);
      console.info(`📦 Zipping ${outputDir} → ${zipPath}`);
      execSync(`cd dist && zip -r ${zipName} .`, { stdio: 'inherit' });
    },
  },
});
