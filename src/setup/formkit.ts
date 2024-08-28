import { plugin as FormKitPlugin, defaultConfig } from '@formkit/vue'

import config from '../../formkit.config';
import { App } from 'vue';

export function setupFormKit(app: App) {
  app.use(FormKitPlugin, defaultConfig(config))
}
