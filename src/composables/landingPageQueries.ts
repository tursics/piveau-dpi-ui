import { ref, shallowRef, computed } from 'vue';
import axios from 'axios';
import * as z from 'zod';

export function useSafeAxiosFetch<T extends z.ZodTypeAny>(schema: T, url: string) {
  const data = shallowRef<z.infer<typeof schema> | null>(null);
  const isLoading = ref(false);
  const isError = ref(false);
  const error = ref<unknown | null>(null);

  (async () => {
    isLoading.value = true;

    try {
      const response = await axios.get(url);
      const parsedResponse = schema.parse(response.data);

      data.value = parsedResponse;
    } catch (e) {
      isError.value = true;
      error.value = e;
      console.error(e);
    } finally {
      isLoading.value = false;
    }
  })();

  return {
    data,
    isLoading,
    isError,
    error
  };
}

/**
 * Returns a reactive object containing live statistics for the landing page
 */
export function useStatsQuery({ hubSearchUrl, sparqlUrl }: { hubSearchUrl: string, sparqlUrl: string }) {
  const simpleSparqlResponseSchema = z.object({
    results: z.object({
      bindings: z.array(
        z.object({
          'callret-0': z.object({
            type: z.any(),
            datatype: z.any(),
            value: z.string().transform((value) => parseInt(value, 10))
          })
        }).passthrough()
      )
    })
  });

  const simpleDatasetSchema = z.object({
    result: z.object({
      index: z.literal('dataset'),
      count: z.number().gte(0),
      facets: z.array(
        z.object({
          id: z.string(),
          items: z.array(z.any())
        }).passthrough()
      )
    })
  }).passthrough();

  const sparqlQuery =  useSafeAxiosFetch(simpleSparqlResponseSchema, sparqlUrl);
  const searchQuery = useSafeAxiosFetch(simpleDatasetSchema, hubSearchUrl);

  const numPublishers = computed(() => {
    if (searchQuery.data.value) {
      return searchQuery.data.value.result.facets.find(facet => facet.id === 'publisher')?.items.length || 0;
    }
    return null;
  });

  const numDatasets = computed(() => {
    if (searchQuery.data.value) {
      return searchQuery.data.value.result.count;
    }
    return null;
  });

  const numDistributions = computed(() => {
    if (sparqlQuery.data.value) {
      return sparqlQuery.data.value.results.bindings[0]['callret-0'].value;
    }
    return null;
  });

  const statsModel = computed(() => ({
    // round numbers of datasets and distributions down to nearest hundred,
    // round numbers of publishers down to nearest ten
    datasets: {
      count: numDatasets.value
        ? `${Math.floor(numDatasets.value / 100) * 100}+`
        : '1100+',
      description: 'Verfügbare Datensätze'
    },
    distributions: {
      count: numDistributions.value
        ? `${Math.floor(numDistributions.value / 100) * 100}+`
        : '2000+',
      description: 'Distributionen'
    },
    publishers: {
      count: numPublishers.value
        ? `${Math.floor(numPublishers.value / 10) * 10}+`
        : '40+',
      description: 'Datenbereitsteller'
    }
  }))

  const defaultVizData = [
    {value: 475, short: 'ENVI', long: 'Umwelt'},
    {value: 228, short: 'GOVE', long: 'Regierung und öffentlicher Sektor'},
    {value: 172, short: 'REGI', long: 'Regionen und Städte'},
    {value: 561, short: 'TECH', long: 'Wissenschaft und Technologie'},
    {value: 119, short: 'ENER', long: 'Energie'},
    {value: 121, short: 'TRAN', long: 'Verkehr'},
    {
      value: 68,
      short: 'AGRI',
      long: 'Landwirtschaft, Fischerei, Forstwirtschaft und Nahrungsmittel'
    },
    {value: 19, short: 'ECON', long: 'Wirtschaft und Finanzen'},
    {value: 3, short: 'HEAL', long: 'Gesundheit'},
    {value: 4, short: 'EDUC', long: 'Bildung, Kultur und Sport'},
    {value: 3, short: 'SOCI', long: 'Bevölkerung und Gesellschaft'},
    {value: 0, short: 'INTR', long: 'Internationale Themen'},
    {value: 0, short: 'JUST', long: 'Justiz, Rechtssystem und öffentliche Sicherheit'}
  ];

  const vizData = computed(() => {
    if (searchQuery.data.value) {
      const categories = searchQuery.data.value.result.facets.find(facet => facet.id === 'categories')?.items;
      if (categories) {
        return categories.map((category) => ({
          value: category.count,
          short: category.id,
          long: category.title.de
        }));
      }
    }
    return defaultVizData;
  });


  return {
    statsModel,
    vizData,
    searchQuery,
    sparqlQuery,
    numPublishers,
    numDatasets,
    numDistributions,
  }
} 