import { createApp } from "vue";
import Appa from './Appa.vue';

import {
  // dateFilters,
  AppSnackbar,
  AppConfirmationDialog,
  bulkDownloadCorsProxyService ,
  corsProxyService,
  runtimeConfigurationService,
  store,
  // InfoSlot,
  // ConditionalInput,
  // AutocompleteInput,
  // CustomNumber,
  // CustomURL,
  // UniqueIdentifierInput,
  // Groupedinput,
  // FileUpload,
  // DatePicker,
  // DateTimePicker,
  SelectedFacetsOverview,
  // vueKeycloak,
  helpers,
} from '@piveau/piveau-hub-ui-modules';

import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import './styles/styles.scss';

import 'popper.js';
import 'bootstrap';
import 'leaflet/dist/leaflet.css';

import '@piveau/piveau-hub-ui-modules/styles';

import runtimeConfig from '../config/runtime-config';
import { glueConfig as GLUE_CONFIG, i18n as messages } from '../config/user-config';

import VueClickAway from "vue3-click-away";
import { createPvRouter } from "./setup/router";
import { i18n } from "./setup/i18n";
import { setupFontawesome } from "./setup/fontawesome";
import { setupProgressbar } from "./setup/progressbar";
import { setupMeta } from "./setup/meta";
import { setupPiwik } from "./setup/piwik";
import { setupSkeletor } from "./setup/vue-skeletor";
import { setupHeaderFooter } from "./setup/setupHeaderFooter";
import { setupPiveauHubUiModules } from "./setup/setupPiveauHubUiModules";


const app = createApp(Appa)

app.use(runtimeConfigurationService, runtimeConfig, { baseConfig: GLUE_CONFIG, debug: true, useExperimentalRuntimeParser: true });
const userConfig = app.config.globalProperties.$env;

setupFontawesome(app);
setupProgressbar(app);
setupSkeletor(app);
setupMeta(app);
setupHeaderFooter(app);
setupPiveauHubUiModules(app, userConfig);

app.use(VueClickAway);
// Vue.use(corsProxyService, env.api.vueAppCorsproxyApiUrl);

app.use(corsProxyService, userConfig.api.vueAppCorsproxyApiUrl)
app.use(bulkDownloadCorsProxyService, userConfig, userConfig.api.vueAppCorsproxyApiUrl);

app.use(store);
const router = createPvRouter({
  app,
  host: window.location.host,
  userConfig,
  keycloak: undefined,
});
router.beforeEach(helpers.createStickyLocale('de'));

setupPiwik(app, router, userConfig)
app.use(router);


const i18nInstance = i18n({
  locale: userConfig.languages.locale,
  fallbackLocale: userConfig.languages.fallbackLocale,
  messages,
})
app.use(i18nInstance);


app.component('AppSnackbar', AppSnackbar);
app.component('AppConfirmationDialog', AppConfirmationDialog);
app.component('SelectedFacetsOverview', SelectedFacetsOverview);

app.config.globalProperties.i18n = i18nInstance;

// await router.isReady();

app.mount('#app');


