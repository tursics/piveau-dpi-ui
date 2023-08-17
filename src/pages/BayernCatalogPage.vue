<template>
  <CatalogPage class="bayern-catalog-page">
    <template #card-datasets>
      <div class="tab-content mt-3">
        <BayernDatasetsPage></BayernDatasetsPage>
      </div>
    </template>
  </CatalogPage>
</template>

<style lang="scss">
  // specified in styles/by/_bayern-catalog-page.scss and imported in styles.scss
</style>

<script>
import { CatalogPage } from '@piveau/piveau-hub-ui-modules';
import BayernDatasetsPage from './BayernDatasetsPage.vue';

export default {
  name: 'BayernCatalogPage',
  components: {
    CatalogPage,
    BayernDatasetsPage
  }
}
</script>
