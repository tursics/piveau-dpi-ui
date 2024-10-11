<script setup lang="ts">

import { DataProviderInterface, dpi } from '@piveau/piveau-hub-ui-modules';
const dcatapdeOdb = JSON.parse(JSON.stringify(dpi.dpiSpecConfig?.dcatapdeODB))
dcatapdeOdb.inputDefinition.distributions.accessService.$formkit = 'repeatableDataService'
const context = {
  specification: dcatapdeOdb,
  specificationName: 'dcatapde-odb-patched',
}

dcatapdeOdb.inputDefinition.datasets.keyword.children[0].children[0].identifier = 'language'

// process through the nested dcatapdeOdb object recursively
// if object contains name === '@language' and '$formkit' === 'select', then set property value to 'de'
// recursion occurs whenever the object contains children, which contains an array of objects

function processObject(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (key === 'name' && value === '@language' && obj.$formkit === 'select') {
      obj.value = 'de'
    }
    if (typeof value === 'object') {
      processObject(value)
    }
  }
}

processObject(dcatapdeOdb)
</script>

<template>
  <div>
    <DataProviderInterface :dpi-context="context" />
  </div>
</template>
