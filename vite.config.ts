import vue from '@vitejs/plugin-vue';
import { defineConfig, loadEnv } from 'vite';
import { lstatSync } from 'node:fs';
import path from 'node:path';
import Icons from 'unplugin-icons/vite';

const isSymlink = (pkg: string) => {
  const packagePath = path.resolve('..', '..', 'node_modules', pkg);
  try {
    return lstatSync(packagePath).isSymbolicLink();
  } catch {
    return false;
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const buildConfig = {
    BASE_PATH: env.VITE_BASE_PATH || '/',
    SERVICE_URL: undefined
  };

  return {
    base: buildConfig.BASE_PATH,

    define: {
      // Shim process.env from webpack
      'process.env': {
        buildconf: buildConfig
      }
    },

    plugins: [
      vue({
        template: {
          compilerOptions: {
            whitespace: 'preserve' ,
          },
        },
      }),
      Icons({
        compiler: 'vue3',
        scale: 1.5,
      })
    ],

    resolve: {
      alias: [
        {
          find: '@',
          replacement: path.resolve(__dirname, 'src'),
        },
        {
          find: '@modules-scss',
          replacement: isSymlink('@piveau/piveau-hub-ui-modules') ?
            path.resolve(__dirname, '..', '..', 'node_modules', '@piveau/piveau-hub-ui-modules', 'dist', 'scss')
            : path.resolve(__dirname, 'node_modules', '@piveau/piveau-hub-ui-modules', 'dist', 'scss'),
        },
        // {
        //   find: /^~(.*)$/,
        //   replacement: '$1',
        // },
        {
          find: '#dpi-css',
          replacement: '@piveau/dpi/css',

          // from @piveau/dpi source code below.
          // in dev mode, we need to import the css from package
          // replacement: command === 'build'
          //   ? '@piveau/dpi/css'
          //   : 'virtual:empty-css',
        },
        {
          find: 'lodash',
          replacement: 'lodash-es',
        },
      ],
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
      preserveSymlinks: false,
    },

    server: {
      port: 8080,
      proxy: {
        '/api/sparql': {
          target: 'https://open.bydata.de/api/sparql',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/sparql/, ''),
        }
      },
    },

    build: {
      target: 'esnext',
      sourcemap: false,
      // Disable css code splitting because it causes
      // flashing-of-unstyled-content (FOUC) issues on production build
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          // Must align with the filename in runtimeconfig.sh
          entryFileNames: 'app.[hash].js',
        }
      }
    },

    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
        },
      },
    },
  };
});
