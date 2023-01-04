/**
 * Configuration template file to bind specific properties to environment variables.
 * All values must have the prefix $VITE_.
 * Their corresponding environment variable key labels must be the values without the $ character.
 * This object should be structurally identical (name and path) to the standard configuration file.
 */
export default {
  title: "$VITE_TITLE",
  description: "$VITE_DESCRIPTION",
  keywords: "$VITE_KEYWORDS",
  api: {
    baseUrl: "$VITE_API_BASE_URL",
    qualityBaseUrl: "$VITE_API_QUALITY_BASE_URL",
    similarityBaseUrl: "$VITE_API_SIMILARITY_BASE_URL",
    gazetteerBaseUrl: "$VITE_API_GAZETTEER_BASE_URL",
    hubUrl: "$VITE_API_HUB_URL",
    catalogBaseUrl: "$VITE_API_CATALOG_BASE_URL",
    authToken: "$VITE_API_AUTH_TOKEN",
    vueAppCorsproxyApiUrl: "$VITE_CORSPROXY_API_URL",
    sparqlUrl: '$VITE_SPARQL_URL',
    fileUploadUrl: '$VITE_FILEUPLOAD_URL',
  },
  tracker: {
    isPiwikPro: '$VITE_TRACKER_IS_PIWIK_PRO',
    siteId: '$VITE_TRACKER_SITE_ID',
    trackerUrl: '$VITE_TRACKER_TRACKER_URL'
  },
  useAuthService: "$VITE_USE_AUTH_SERVICE",
  keycloak: {
    enableLogin: "$VITE_KEYCLOAK_ENABLE_LOGIN",
    realm: "$VITE_KEYCLOAK_REALM",
    url: "$VITE_KEYCLOAK_URL",
    "ssl-required": "$VITE_KEYCLOAK_SSL_REQUIRED",
    clientId: "$VITE_KEYCLOAK_CLIENT_ID",
    "public-client": "$VITE_KEYCLOAK_PUBLIC_CLIENT",
    "verify-token-audience": "$VITE_KEYCLOAK_VERIFY_TOKEN_AUDIENCE",
    "use-resource-role-mappings": "$VITE_KEYCLOAK_USE_RESOURCE_ROLE_MAPPINGS",
    "confidential-port": "$VITE_KEYCLOAK_CONFIDENTIAL_PORT"
  },
  rtp: {
    grand_type: "$VITE_RTP_GRAND_TYPE",
    audience: "$VITE_RTP_AUDIENCE"
  },
  languages: {
    useLanguageSelector: "$VITE_LANGUAGES_USE_LANGUAGE_SELECTOR",
    locale: "$VITE_LANGUAGES_LOCALE",
    fallbackLocale: "$VITE_LANGUAGES_FALLBACK_LOCALE"
  },
  routerOptions: {
    base: "$VITE_ROUTER_OPTIONS_BASE",
    mode: "$VITE_ROUTER_OPTIONS_MODE"
  },
  navigation: {
    top: {
      main: {
        data: {
          sparql: {
            show: "$VITE_NAVIGATION_TOP_MAIN_DATA_SPARQL_SHOW"
          }
        }
      }
    }
  },
  catalogs: {
    facets: {
      useDatasetFacetsMap: "$VITE_CATALOGS_FACETS_USE_DATASET_FACETS_MAP",
      cutoff: "$VITE_CATALOGS_FACETS_CUTOFF",
      showClearButton: "$VITE_CATALOGS_FACETS_SHOW_CLEAR_BUTTON",
      showFacetsTitle: "$VITE_CATALOGS_FACETS_SHOW_FACETS_TITLE"
    }
  },
  datasets: {
    facets: {
      useDatasetFacetsMap: "$VITE_DATASETS_FACETS_USE_DATASET_FACETS_MAP",
      cutoff: "$VITE_DATASETS_FACETS_CUTOFF",
      showClearButton: "$VITE_DATASETS_FACETS_SHOW_CLEAR_BUTTON",
      showFacetsTitle: "$VITE_DATASETS_FACETS_SHOW_FACETS_TITLE"
    }
  },
  datasetDetails: {
    header: {
      navigation: "$VITE_DATASETDETAILS_HEADER_NAVIGATION",
      hidePublisher: "$VITE_DATASETDETAILS_HEADER_HIDE_PUBLISHER",
      hideDate: "$VITE_DATASETDETAILS_HEADER_HIDE_DATE"
    },
    keywords: {
      showTitle: "$VITE_DATASETDETAILS_KEYWORDS_SHOW_TITLE"
    },
    description: {
      enableMarkdownInterpretation: "$VITE_DATASETDETAILS_DESCRIPTION_ENABLE_MARKDOWN_INTERPRETATION"
    },
    distributions: {
      displayAll: "$VITE_DATASETDETAILS_DISTRIBUTIONS_DISPLAY_ALL",
      displayCount: "$VITE_DATASETDETAILS_DISTRIBUTIONS_DISPLAY_COUNT",
      incrementSteps: "$VITE_DATASETDETAILS_DISTRIBUTIONS_INCREMENT_STEPS",
      descriptionMaxLines: "$VITE_DATASETDETAILS_DISTRIBUTIONS_DESCRIPTION_MAX_LINES",
      descriptionMaxChars: "$VITE_DATASETDETAILS_DISTRIBUTIONS_DESCRIPTION_MAX_CHARS",
      showValidationButton: "$VITE_DATASETDETAILS_DISTRIBUTIONS_SHOW_VALIDATION_BUTTON",
    },
    pages: {
      isVisible: "$VITE_DATASETDETAILS_PAGES_IS_VISIBLE",
      displayAll: "$VITE_DATASETDETAILS_PAGES_DISPLAY_ALL",
      displayCount: "$VITE_DATASETDETAILS_PAGES_DISPLAY_COUNT",
      incrementSteps: "$VITE_DATASETDETAILS_PAGES_INCREMENT_STEPS",
      descriptionMaxLines: "$VITE_DATASETDETAILS_PAGES_DESCRIPTION_MAX_LINES",
      descriptionMaxChars: "$VITE_DATASETDETAILS_PAGES_DESCRIPTION_MAX_CHARS",
    },
    visualisations: {
      isVisible: "$VITE_DATASETDETAILS_VISUALISATIONS_IS_VISIBLE",
      displayAll: "$VITE_DATASETDETAILS_VISUALISATIONS_DISPLAY_ALL",
      displayCount: "$VITE_DATASETDETAILS_VISUALISATIONS_DISPLAY_COUNT",
      incrementSteps: "$VITE_DATASETDETAILS_VISUALISATIONS_INCREMENT_STEPS",
      descriptionMaxLines: "$VITE_DATASETDETAILS_VISUALISATIONS_DESCRIPTION_MAX_LINES",
      descriptionMaxChars: "$VITE_DATASETDETAILS_VISUALISATIONS_DESCRIPTION_MAX_CHARS",
    },
    bulkDownload: {
      buttonPosition: "$VITE_DATASETDETAILS_BULKDOWNLOAD_BUTTON_POSITION",
      MAX_FILE_TITLE_LENGTH: "$VITE_DATASETDETAILS_BULKDOWNLOAD_MAX_FILE_TITLE_LENGTH",
      MAX_REQUESTS_COUNT: "$VITE_DATASETDETAILS_BULKDOWNLOAD_MAX_REQUESTS_COUNT",
      INTERVAL_MS: "$VITE_DATASETDETAILS_BULKDOWNLOAD_INTERVAL_MS",
      TIMEOUT_MS: "$VITE_DATASETDETAILS_BULKDOWNLOAD_TIMEOUT_MS",
    },
  },
  maps: {
    useAnimation: "$VITE_MAPS_USE_ANIMATION",
    urlTemplate: "$VITE_MAPS_URL_TEMPLATE",
    options: {
      id: "$VITE_MAPS_OPTIONS_ID",
      accessToken: "$VITE_MAPS_OPTIONS_ACCESS_TOKEN",
      attribution: "$VITE_MAPS_OPTIONS_ATTRIBUTION"
    },
    location: "$VITE_MAPS_LOCATION",
    spatialType: "$VITE_MAPS_SPATIAL_TYPE",
    height: "$VITE_MAPS_HEIGHT",
    width: "$VITE_MAPS_WIDTH",
    mapContainerId: "$VITE_MAPS_MAP_CONTAINER_ID",
    mapStyle: {
      color: "$VITE_MAPS_MAP_STYLE_COLOR",
      fillColor: "$VITE_MAPS_MAP_STYLE_FILL_COLOR",
      fillOpacity: "$VITE_MAPS_MAP_STYLE_FILL_OPACITY",
      weight: "$VITE_MAPS_MAP_STYLE_WEIGHT",
      radius: "$VITE_MAPS_MAP_STYLE_RADIUS",
    },
    sender: {
      startBounds: "$VITE_MAPS_SENDER_START_BOUNDS",
      height: "$VITE_MAPS_SENDER_HEIGHT",
      width: "$VITE_MAPS_SENDER_WIDTH",
      mapContainerId: "$VITE_MAPS_SENDER_MAP_CONTAINER_ID",
    },
    receiver: {
      startBounds: "$VITE_MAPS_RECEIVER_START_BOUNDS",
      height: "$VITE_MAPS_RECEIVER_HEIGHT",
      width: "$VITE_MAPS_RECEIVER_WIDTH",
      mapContainerId: "$VITE_MAPS_RECEIVER_MAP_CONTAINER_ID",
      attributionPosition: "$VITE_MAPS_RECEIVER_ATTRIBUTION_POSITION",
    },
  },
  upload: {
    useUpload: "$VITE_UPLOAD_USE_UPLOAD",
    buttons: {
      Dataset: "$VITE_UPLOAD_BUTTONS_DATASET",
      Catalogue: "$VITE_UPLOAD_BUTTONS_CATALOGUE"
    }
  },
  doiRegistrationService: {
    persistentIdentifierType: "$VITE_DOI_REGISTRATION_SERVICE_PERSISTENT_IDENTIFIER_TYPE",
  }
}
