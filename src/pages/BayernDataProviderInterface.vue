<script setup lang="ts">

import { DataProviderInterface, dpi } from '@piveau/piveau-hub-ui-modules';
const dcatapdeOdb = JSON.parse(JSON.stringify(dpi.dpiSpecConfig?.dcatapdeODB))
dcatapdeOdb.inputDefinition.distributions.accessService.$formkit = 'repeatableDataService'
const context = {
  specification: dcatapdeOdb,
  specificationName: 'dcatapde-odb-patched',
}
</script>

<template>
  <div>
    <DataProviderInterface :dpi-context="context" />
  </div>
</template>
