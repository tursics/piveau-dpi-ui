<!-- ERROR page -->

<template>
  <div class="container-fluid">
    <div class="row mt-1 mb-3">
      <div class="col-10 offset-1">
        <slot>
          <h1>Error 404</h1>
          <p>Die angeforderte Ressource wurde nicht gefunden. Sie können erneut von der <app-link :to="{name: 'Datasets'}">Datensatzsuche aus starten</app-link>.</p>
        </slot>
      </div>
    </div>
  </div>
</template>

<script>
import AppLink from "../../node_modules/@piveau/piveau-hub-ui-modules/dist/widgets/AppLink.vue";

export default {
  name: 'NotFound',
  components: { AppLink },
  metaInfo() {
    return {
      title: this.$t('message.metadata.notFound'),
      meta: [
        { name: 'description', vmid: 'description', content: `${this.$t('message.metadata.notFound')} - ${this.$env.metadata.description}` },
        { name: 'keywords', vmid: 'keywords', content: `${this.$env.metadata.keywords} ${this.$t('message.metadata.notFound')}` },
        { name: 'robots', content: 'noindex, follow' },
      ],
    };
  },
  mounted() {
    if (this.$piwik) {
      this.$piwik.trackInteraction('not_found', {
        screen_title: window.title,
        page_url: window.location.href,
        dataset_ID: this.$route.query.dataset || '',
      });
    }
  },
};
</script>
