/* eslint-disable */
import Vue from 'vue';
import Router from 'vue-router';
import {glueConfig as GLUE_CONFIG} from '../config/user-config';
import { KNOWN_ODP_CATALOG_IDS, KNOWN_DISALLOWED_CATALOG_IDS } from './utils/constants';
import {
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
import { generateRoutes } from './generateRoutes';



Vue.use(Router);

function getLeftmostSubdomain(hostname) {
  // Strip port number if present
  const domainWithoutPort = hostname.split(':')[0];
  
  // Construct regex patterns
  const secondLevelPattern = '(co\\.uk|com\\.au|co\\.nz|co\\.za|com\\.br)';
  const generalPattern = new RegExp(`^(www\\.)?([^\\.]+)\\.([^\\.]+\\.${secondLevelPattern}|[^\\.]+\\.[^\\.]+)$`);
  const localPattern = /^([^\.]+)\.local$/;
  
  // Match against .local pattern
  const localMatch = domainWithoutPort.match(localPattern);
  if (localMatch) {
      return localMatch[1];
  }
  
  // Match the subdomain for general domains
  const match = domainWithoutPort.match(generalPattern);
  
  if (match && match[2] && match[2] !== 'www') {
      return match[2];
  }
  
  return '';
}

async function isOdp(catalogId, hubSearchApiBaseUrl) {
  if (KNOWN_DISALLOWED_CATALOG_IDS.includes(catalogId)) {
    return false;
  }

  if (KNOWN_ODP_CATALOG_IDS.includes(catalogId)) {
    return true;
  }

  const url = `${hubSearchApiBaseUrl}catalogues/${catalogId}`;
  const response = await fetch(url, {method: 'GET'});
  return response.ok;
}

export async function createRouter(hubSearchApiBaseUrl) {
  const host = window.location.host;

  const maybeCatalogId = getLeftmostSubdomain(host);
  const _isOdp = maybeCatalogId
    ? await isOdp(maybeCatalogId, hubSearchApiBaseUrl)
    : false;

  const routes = generateRoutes({ isOdp: _isOdp, });
  
  const router = new Router({
    base: '/',
    mode: GLUE_CONFIG.routing.routerOptions.mode,
    linkActiveClass: 'active',
    scrollBehavior(to, from, savedPosition) {
      if (to.matched.some(route => route.meta.scrollTop)) return {x: 0, y: 0};
      else if (savedPosition) return savedPosition;
      else return {x: 0, y: 0};
    },
    routes,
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

  return router;
}
