import RepeatableDataService from './src/components/RepeatableDataService.vue';
import { DefaultConfigOptions } from '@formkit/vue';
import { inputDefinitions } from '@piveau/piveau-hub-ui-modules';

import { FormKitValidationRule } from '@formkit/validation'

/**
 * Determine if the given input's value is a URL.
 * @param context - The FormKitValidationContext
 * @public
 */
const url: FormKitValidationRule = function url({ value }, ...stack) {
  try {
    const protocols = stack.length ? stack : ['http:', 'https:']
    const url = new URL(String(value))
    if (!protocols.includes(url.protocol)) {
      return false
    }
    // Check for whitespace characters in the query string
    if (/\s/.test(String(value))) {
      return false
    }
    return true
  } catch {
    return false
  }
}



const config: DefaultConfigOptions = {
  inputs: {
    ...inputDefinitions,
    repeatableDataService: {
      type: 'list',
      component: RepeatableDataService,
    }
  },
  rules: {
    url,
  }
}

export default config
