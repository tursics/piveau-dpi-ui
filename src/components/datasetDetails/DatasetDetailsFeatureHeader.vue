<template>
   <div class="d-flex w-100 heading">
          <h2 class="dsd-feature-title">{{ title }}</h2>
    </div>
  </template>
  
  <script>
  export default {
    name: "DatasetDetailsFeatureHeader",
    props: {
      onClick: Function,
      title: String,
      tag: String,
      arrowDown: Boolean
    }
  }
  </script>
  
  <style lang="scss" scoped>
  .heading {
    cursor: pointer;
  }
  .arrow {
    padding-right: 0;
  }

  .dsd-feature-title {
    color: var(--bayern);
    padding-left: 60px 
  }

  @media screen and (max-width: 991px) {
    .dsd-feature-header-arrow-container {
      width: 48px !important;
      order: 2;
      padding-right: 15px;
    }

    .dsd-feature-title {
    padding: 0 15px 
    }
  }
  </style>
  