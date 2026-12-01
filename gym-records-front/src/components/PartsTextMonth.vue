<template>
  <v-btn @click="getMonth('prev')" icon="mdi-chevron-left" size="small" variant="text"></v-btn>
  <v-dialog>
    <template #activator="{ props: activatorProps }">
      <v-btn class="display-month text-title-large" variant="text" width="10em" v-bind="activatorProps">{{ ComUtils.formatDate(model, 'monthAndYear') }}</v-btn>
    </template>
    <v-month-picker v-model="model"></v-month-picker>
  </v-dialog>
  <v-btn @click="getMonth('next')" icon="mdi-chevron-right" size="small" variant="text"></v-btn>
</template>

<script setup>
  import * as ComUtils from '@/common/ComUtils.js'

  const model = defineModel();

  const getMonth = (p_ope) => {
    const curYear = Number(model.value.split('-')[0]);
    const curMonth = Number(model.value.split('-')[1]);
    if (p_ope === 'prev') {
      model.value = new Date(curYear, curMonth - 1, 1).toISOString().slice(0, 7);
    }
    if (p_ope === 'next') {
      model.value = new Date(curYear, curMonth + 1, 1).toISOString().slice(0, 7);
    }
  }
</script>