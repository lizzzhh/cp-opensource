<script setup lang="ts">
import { computed } from 'vue';
import { useEntitiesStore } from '@/stores/entities';
import { storeToRefs } from 'pinia';
import { useWidgetsStore } from '@/stores/widgets';
import type { widgetProp } from '@/utils/widgets';

const props = defineProps<{
  entityId: string;
  propDef: widgetProp;
}>();
const entitiesStore = useEntitiesStore();
const { entitiesData } = storeToRefs(entitiesStore);
</script>

<template>
  <div class="from-string-input">
    <p>{{ propDef.label }}</p>
    <a-input v-model:value="entitiesData[entityId].props[propDef.key]"></a-input>
  </div>
</template>

<style scoped>
.from-string-input {
}
</style>
