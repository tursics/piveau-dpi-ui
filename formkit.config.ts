import RepeatableDataService from './src/components/RepeatableDataService.vue';
import { DefaultConfigOptions } from '@formkit/vue';
import { inputDefinitions } from '@piveau/piveau-hub-ui-modules';

const config: DefaultConfigOptions = {
    inputs: {
        ...inputDefinitions,
        repeatableDataService: {
          type: 'list',
          component: RepeatableDataService,
        }
    }
}

export default config
