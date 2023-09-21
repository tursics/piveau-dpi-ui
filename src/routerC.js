/* eslint-disable */
import Vue from 'vue';
import Router from 'vue-router';
import {glueConfig as GLUE_CONFIG} from '../config/user-config';
import {
  Auth,
  DatasetDetailsCategories,
  DatasetDetailsQuality,
  DatasetDetailsSimilarDatasets,
  DatasetDetailsDataset,
  //DatasetDetails,
  MapBasic,
  MapBoundsReceiver,
  Datasets,
  Catalogues,
  CatalogPage,
  NotFound,
  SparqlSearch,
  // Imprint,
  // PrivacyPolicy,
  DataProviderInterface,
  DataFetchingComponent,
  OverviewPage,
  InputPage,
  DraftsPage,
  LinkedDataViewer,
  UserProfilePage,
  UserCataloguesPage,
  decode,
} from "@piveau/piveau-hub-ui-modules";
import Imprint from "./pages/Imprint.vue"
import Accessibility from "./pages/Accessibility.vue"
import PrivacyPolicy from "./pages/PrivacyPolicy.vue"
import LandingPage from "./pages/LandingPage.vue"
import DataProvider from "./pages/DataProvider.vue"
import DatasetDetails from "./components/DatasetDetails.vue"
import BayernDatasetsPage from "./pages/BayernDatasetsPage.vue"
import Definition from "./pages/Definition.vue"
import Licenses from "./pages/Licenses.vue"
import Metadata from "./pages/Metadata.vue"
import Provisioning from "./pages/Provisioning.vue"
import BayernCatalogPage from "./pages/BayernCatalogPage.vue"
import Partners from "@/pages/Partners.vue";
import BayernDatasetDetailsDataset from './components/datasetDetails/BayernDatasetDetailsDataset.vue'
import Info from "@/pages/Info.vue";
import Usage from "@/pages/Usage.vue";
import TermsOfUse from "@/pages/TermsOfUse.vue";



Vue.use(Router);

const title = GLUE_CONFIG.metadata.title;
const host = window.location.host;


let routes = [];
if (host.startsWith('open') || host.startsWith('odb') || host.startsWith('localhost')) {
  routes = [{
    path: '/',
    redirect: {name: 'LandingPage'},
    meta: {
      title,
    },
  },
    {
      path: '/home',
      name: 'LandingPage',
      component: LandingPage,
      meta: {
        title,
      },
    },
    {
      path: '/dataprovider',
      name: 'DataProvider',
      component: DataProvider,
      meta: {
        title,
      },
    },
    {
      path: '/datasets',
      name: 'Datasets',
      component: BayernDatasetsPage,
      meta: {
        title,
      },
    },
    {
      path: '/datasets/:ds_id',
      component: DatasetDetails,
      children: [
        {
          path: '',
          name: 'DatasetDetailsDataset',
          components: {
            datasetDetailsSubpages: BayernDatasetDetailsDataset,
          },
          meta: {
            title,
          },
        },
        {
          path: 'categories',
          name: 'DatasetDetailsCategories',
          components: {
            datasetDetailsSubpages: DatasetDetailsCategories,
          },
          meta: {
            title,
          },
        },
        {
          path: 'similarDatasets',
          name: 'DatasetDetailsSimilarDatasets',
          components: {
            datasetDetailsSubpages: DatasetDetailsSimilarDatasets,
          },
          meta: {
            title,
          },
        },
        {
          path: 'quality',
          name: 'DatasetDetailsQuality',
          components: {
            datasetDetailsSubpages: DatasetDetailsQuality,
          },
          meta: {
            title,
          },
        },
        // {
        //   path: 'activityStream',
        //   name: 'DatasetDetailsActivityStream',
        //   component: {
        //     datasetDetailsSubpages: DatasetDetailsActivityStream,
        //   },
        //   meta: {
        //     title,
        //   },
        // },
        // {
        //   path: 'distributions/:dist_id',
        //   name: 'DistributionDetails',
        //   component: DistributionDetails,
        //   meta: {
        //     title,
        //   },
        // },
      ],
      meta: {
        title,
      },
    },
    {
      path: '/catalogues',
      name: 'Catalogues',
      component: Catalogues,
      meta: {
        title,
      },
    },
    {
      path: '/catalogues/:ctlg_id',
      name: 'CatalogueDetails',
      component: BayernCatalogPage,
      meta: {
        title,
      },
    },

    // {
    //   path: '/home',
    //   name: 'Home',
    //   component: Home,
    //   meta: {
    //     title,
    //   },
    // },
    {
      path: '/imprint',
      name: 'Imprint',
      component: Imprint,
      title,
    },
    {
      path: '/privacypolicy',
      name: 'PrivacyPolicy',
      component: PrivacyPolicy,
      meta: {
        title,
      },
    },
    {
      path: '/de/legal-notice',
      redirect: {name: 'PrivacyPolicy'},
      meta: {
        title,
      },
    },
    {
      path: '/accessibility',
      name: 'Accessibility',
      component: Accessibility,
      meta: {
        title,
      },
    },
    {
      path: '/info/definition',
      name: 'Definition',
      component: Definition,
      meta: {
        title,
      },
    },
    {
      path: '/info/licenses',
      name: 'Licenses',
      component: Licenses,
      meta: {
        title,
      },
    },
    {
      path: '/info/metadata',
      name: 'Metadata',
      component: Metadata,
      meta: {
        title,
      },
    },
    {
      path: '/info/provisioning',
      name: 'Provisioning',
      component: Provisioning,
      meta: {
        title,
      },
    },
    {
      path: '/usage',
      name: 'API',
      component: Usage
      ,
      meta: {
        title,
      },
    },
    {
      path: '/info',
      name: 'Info',
      component: Info,
      meta: {
        title,
      },
    },
    {
      path: '/termsofuse',
      name: 'TermsOfUse',
      component: TermsOfUse,
      meta: {
        title,
      },
    },
    {
      path: '/maps',
      name: 'MapBasic',
      component: MapBasic,
      meta: {
        title,
      },
    },
    {
      path: '/mapsBoundsReceiver',
      name: 'MapBoundsReceiver',
      component: MapBoundsReceiver,
      meta: {
        title,
      },
    },
    {
      path: '/logout',
      name: 'Logout',
      component: Auth,
      meta: {
        title,
      },
    },

    // {
    //   path: '/login',
    //   name: 'login',
    //   component: Auth,
    //   meta: {
    //     title,
    //     requiresAuth: true,
    //   },
    // },
    {
      path: '/404',
      alias: '*',
      name: 'NotFound',
      component: NotFound,
      meta: {
        title,
      },
    },
    {
      path: '/sparql',
      name: 'SparqlSearch',
      component: SparqlSearch,
    },
    {
      path: '/partners',
      component: Partners,
      meta: {
        title,
      },
    },]
} else {
  routes = [
    {
      path: '/',
      name: 'CatalogueDetails',
      component: BayernCatalogPage,
      meta: {
        title,
      },
    },
    {
      path: '/datasets/:ds_id',
      component: DatasetDetails,
      children: [
        {
          path: '',
          name: 'DatasetDetailsDataset',
          components: {
            datasetDetailsSubpages: BayernDatasetDetailsDataset,
          },
          meta: {
            title,
          },
        },
        {
          path: 'categories',
          name: 'DatasetDetailsCategories',
          components: {
            datasetDetailsSubpages: DatasetDetailsCategories,
          },
          meta: {
            title,
          },
        },
        {
          path: 'similarDatasets',
          name: 'DatasetDetailsSimilarDatasets',
          components: {
            datasetDetailsSubpages: DatasetDetailsSimilarDatasets,
          },
          meta: {
            title,
          },
        },
        {
          path: 'quality',
          name: 'DatasetDetailsQuality',
          components: {
            datasetDetailsSubpages: DatasetDetailsQuality,
          },
          meta: {
            title,
          },
        },
        // {
        //   path: 'activityStream',
        //   name: 'DatasetDetailsActivityStream',
        //   component: {
        //     datasetDetailsSubpages: DatasetDetailsActivityStream,
        //   },
        //   meta: {
        //     title,
        //   },
        // },
        // {
        //   path: 'distributions/:dist_id',
        //   name: 'DistributionDetails',
        //   component: DistributionDetails,
        //   meta: {
        //     title,
        //   },
        // },
      ],
      meta: {
        title,
      },
    }
  ]
}


const router = new Router({
  base: '/',
  mode: GLUE_CONFIG.routing.routerOptions.mode,
  linkActiveClass: 'active',
  scrollBehavior(to, from, savedPosition) {
    if (to.matched.some(route => route.meta.scrollTop)) return {x: 0, y: 0};
    else if (savedPosition) return savedPosition;
    else return {x: 0, y: 0};
  },
  routes: routes
});


if (GLUE_CONFIG.content.dataProviderInterface.useService) {
  router.addRoute({
    path: '/dpi/draft',
    name: 'DataProviderInterface-Draft',
    component: DraftsPage,
    meta: {
      requiresAuth: true,
    }
  }),
    router.addRoute({
      path: '/dpi/draft/:name.:format',
      name: 'DataProviderInterface-LinkedData',
      component: LinkedDataViewer,
      props: true,
      meta: {
        requiresAuth: true,
      }
    }),
    router.addRoute({
      path: '/dpi/user/',
      name: 'DataProviderInterface-UserProfile',
      component: UserProfilePage,
      meta: {
        requiresAuth: true,
      }
    }),
    router.addRoute({
      path: '/dpi/user-catalogues',
      name: 'DataProviderInterface-UserCatalogues',
      component: UserCataloguesPage,
      meta: {
        requiresAuth: true,
      }
    }),
    router.addRoute({
      path: '/dpi/edit/:catalog/:property/:id',
      name: "DataProviderInterface-Edit",
      component: DataFetchingComponent,
      props: true
    }),
    router.addRoute({
        path: "/dpi",
        name: "DataProviderInterface",
        component: DataProviderInterface,
        meta: {
          requiresAuth: true,
        },
        children: [
          {
            path: ":property",
            name: "DataProviderInterface-Home",
            redirect: {path: ':property/step1'},
            props: true
          },
          {
            path: ":property/overview",
            name: "DataProviderInterface-Overview",
            component: OverviewPage,
            props: true
          },
          {
            path: ":property/:page",
            name: "DataProviderInterface-Input",
            component: InputPage,
            props: true,
            children: [
              {
                path: ":id",
                name: "DataProviderInterface-ID",
                component: InputPage,
                props: true,
              },
            ],
          },
        ]
      },
    );
}

router.beforeEach((to, from, next) => {
  // Hash mode backward-compatibility
  // Fixes https://gitlab.fokus.fraunhofer.de/viaduct/organisation/issues/432
  if (to?.redirectedFrom?.substring(0, 3) === '/#/') {
    let path = to.redirectedFrom.substring(2);
    const base = `${GLUE_CONFIG.routing.routerOptions.base}/`;
    if (path.startsWith(base)) {
      // Restore standard Vue behavior when navigated to '/#/base'
      // so you are redirected to '/base' instead of '/base/base'
      path = '/';
    }
    next({path, replace: true});
    return;
  }

  let isLinkedDataRequest = false;

  // RDF|N3|JSON-LD redirects
  if (/^\/(data\/)?datasets\/[a-z0-9-_]+(\.rdf|\.n3|\.jsonld|\.ttl|\.nt)/.test(to.path)) {
    isLinkedDataRequest = true;
    let locale = to.query.locale ? `&locale=${to.query.locale}` : '';
    window.location = `${router.app.$env.api.hubUrl}${to.path}?useNormalizedId=true${locale}`;
  }

  if (/^\/(data\/)?api\/datasets\/[a-z0-9-_]+(\.rdf|\.n3|\.jsonld|\.ttl|\.nt)/.test(to.path)) {
    isLinkedDataRequest = true;
    let locale = to.query.locale ? `?locale=${to.query.locale}` : '';
    let returnPath = to.path.replace('/api', '')
      .replace(/(\.rdf|\.n3|\.jsonld|\.ttl|\.nt)/, '')
      .replace('?useNormalizedId=true', '');
    window.location = `${window.location.protocol}//${window.location.host}${GLUE_CONFIG.routing.routerOptions.base}${returnPath}${locale}`;
  }

  if (isLinkedDataRequest) {
    // Redirect to the same page but without linked data file ending suffix
    // to prevent the 404 redirection due to app trying to fetch the wrong dataset id
    const datasetIdWithoutSuffix = to.params?.ds_id.replace(/(\.rdf|\.n3|\.jsonld|\.ttl|\.nt)/, '');
    const newRoute = {...to, params: {...to.params, ds_id: datasetIdWithoutSuffix}};
    next(newRoute);
    return;
  }

  // Authentication
  if (to.matched.some(record => record.meta.requiresAuth)) {
    const auth = router.app.$env.authentication.useService
      ? router.app.$keycloak.authenticated
      : null;
    if (!auth) {
      // TODO: Show unauthorized page here
    } else {
      router.app.$keycloak.getRtpToken().then((rtpToken) => {
        const decodedAccessToken = decode(rtpToken);
        let isAuthenticated = false;
        decodedAccessToken.authorization.permissions.forEach((permission) => {
          if (permission.scopes.find(scope => scope === 'dataset:create')) isAuthenticated = true;
        });
        isAuthenticated
          ? next()
          : next({name: 'Datasets'});
      });
    }
  } else if (!to.query.locale && from.query.locale) {
    const pathWithCurrentLocale = `${to.path}?locale=${from.query.locale}`;
    next({path: pathWithCurrentLocale});
  } else {
    document.title = to.meta.title;
    next();
  }
});

export default router;
