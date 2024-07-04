import { plugin as FormKitPlugin, defaultConfig } from '@formkit/vue'
import '@formkit/themes/genesis'
import config from '../../formkit.config.ts';
import { App } from 'vue';

export function setupFormKit(app: App) {
  app.use(FormKitPlugin, {
    ...defaultConfig,
    ...config
  })
}
