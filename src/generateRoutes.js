import { glueConfig as GLUE_CONFIG } from '../config/user-config';
import {
  Auth,
  DatasetDetailsCategories,
  DatasetDetailsQuality,
  DatasetDetailsSimilarDatasets,
  //DatasetDetails,
  MapBasic,
  MapBoundsReceiver, Catalogues, NotFound,
  SparqlSearch
} from "@piveau/piveau-hub-ui-modules";
import Imprint from "./pages/Imprint.vue";
import Accessibility from "./pages/Accessibility.vue";
import PrivacyPolicy from "./pages/PrivacyPolicy.vue";
import LandingPage from "./pages/LandingPage.vue";
import DataProvider from "./pages/DataProvider.vue";
import DatasetDetails from "./components/DatasetDetails.vue";
import BayernDatasetsPage from "./pages/BayernDatasetsPage.vue";
import Definition from "./pages/Definition.vue";
import Licenses from "./pages/Licenses.vue";
import Metadata from "./pages/Metadata.vue";
import Provisioning from "./pages/Provisioning.vue";
import BayernCatalogPage from "./pages/BayernCatalogPage.vue";
import Partners from "@/pages/Partners.vue";
import BayernDatasetDetailsDataset from './components/datasetDetails/BayernDatasetDetailsDataset.vue';
import Info from "@/pages/Info.vue";
import Usage from "@/pages/Usage.vue";
import TermsOfUse from "@/pages/TermsOfUse.vue";

const title = GLUE_CONFIG.metadata.title;
export function generateRoutes({
  isOdp = true,
}) {
  let routes = [];
  const defaultMeta = {
    title,
  };

  const datasetDetailsChildren = [
    {
      path: '',
      name: 'DatasetDetailsDataset',
      components: {
        datasetDetailsSubpages: BayernDatasetDetailsDataset,
      },
      meta: defaultMeta,
    },
    {
      path: 'categories',
      name: 'DatasetDetailsCategories',
      components: {
        datasetDetailsSubpages: DatasetDetailsCategories,
      },
      meta: defaultMeta,
    },
    {
      path: 'similarDatasets',
      name: 'DatasetDetailsSimilarDatasets',
      components: {
        datasetDetailsSubpages: DatasetDetailsSimilarDatasets,
      },
      meta: defaultMeta,
    },
    {
      path: 'quality',
      name: 'DatasetDetailsQuality',
      components: {
        datasetDetailsSubpages: DatasetDetailsQuality,
      },
      meta: defaultMeta,
    },
    // Uncomment if needed
    // {
    //   path: 'activityStream',
    //   name: 'DatasetDetailsActivityStream',
    //   component: {
    //     datasetDetailsSubpages: DatasetDetailsActivityStream,
    //   },
    //   meta: defaultMeta,
    // },
    // {
    //   path: 'distributions/:dist_id',
    //   name: 'DistributionDetails',
    //   component: DistributionDetails,
    //   meta: defaultMeta,
    // },
  ];

  const defaultRoutes = [
    {
      path: '/datasets/:ds_id',
      component: DatasetDetails,
      children: datasetDetailsChildren,
      meta: defaultMeta,
    },
  ];

  if (!isOdp) {
    routes = [
      {
        path: '/',
        redirect: { name: 'LandingPage' },
        meta: defaultMeta,
      },
      {
        path: '/home',
        name: 'LandingPage',
        component: LandingPage,
        meta: defaultMeta,
      },
      {
        path: '/dataprovider',
        name: 'DataProvider',
        component: DataProvider,
        meta: defaultMeta,
      },
      {
        path: '/datasets',
        name: 'Datasets',
        component: BayernDatasetsPage,
        meta: defaultMeta,
      },
      {
        path: '/catalogues',
        name: 'Catalogues',
        component: Catalogues,
        meta: defaultMeta,
      },
      {
        path: '/catalogues/:ctlg_id',
        name: 'CatalogueDetails',
        component: BayernCatalogPage,
        meta: defaultMeta,
      },
      {
        path: '/imprint',
        name: 'Imprint',
        component: Imprint,
        meta: defaultMeta,
      },
      {
        path: '/privacypolicy',
        name: 'PrivacyPolicy',
        component: PrivacyPolicy,
        meta: defaultMeta,
      },
      {
        path: '/de/legal-notice',
        redirect: { name: 'PrivacyPolicy' },
        meta: defaultMeta,
      },
      {
        path: '/accessibility',
        name: 'Accessibility',
        component: Accessibility,
        meta: defaultMeta,
      },
      {
        path: '/info/definition',
        name: 'Definition',
        component: Definition,
        meta: defaultMeta,
      },
      {
        path: '/info/licenses',
        name: 'Licenses',
        component: Licenses,
        meta: defaultMeta,
      },
      {
        path: '/info/metadata',
        name: 'Metadata',
        component: Metadata,
        meta: defaultMeta,
      },
      {
        path: '/info/provisioning',
        name: 'Provisioning',
        component: Provisioning,
        meta: defaultMeta,
      },
      {
        path: '/usage',
        name: 'API',
        component: Usage,
        meta: defaultMeta,
      },
      {
        path: '/info',
        name: 'Info',
        component: Info,
        meta: defaultMeta,
      },
      {
        path: '/termsofuse',
        name: 'TermsOfUse',
        component: TermsOfUse,
        meta: defaultMeta,
      },
      {
        path: '/maps',
        name: 'MapBasic',
        component: MapBasic,
        meta: defaultMeta,
      },
      {
        path: '/mapsBoundsReceiver',
        name: 'MapBoundsReceiver',
        component: MapBoundsReceiver,
        meta: defaultMeta,
      },
      {
        path: '/logout',
        name: 'Logout',
        component: Auth,
        meta: defaultMeta,
      },
      {
        path: '/404',
        alias: '*',
        name: 'NotFound',
        component: NotFound,
        meta: defaultMeta,
      },
      {
        path: '/sparql',
        name: 'SparqlSearch',
        component: SparqlSearch,
      },
      {
        path: '/partners',
        component: Partners,
        meta: defaultMeta,
      },
      ...defaultRoutes
    ];
  } else {
    routes = [
      {
        path: '/',
        name: 'CatalogueDetails',
        component: BayernCatalogPage,
        meta: defaultMeta,
      },
      ...defaultRoutes
    ];
  }

  return routes;
}
