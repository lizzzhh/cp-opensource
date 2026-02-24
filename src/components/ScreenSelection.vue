<script setup lang="ts">
import { h, ref } from 'vue';
import { useScreensStore } from '@/stores/screens';
import { storeToRefs } from 'pinia';
import { useEntitiesStore } from '@/stores/entities';

// 修改屏幕...
function onEdit(targetKey: string | MouseEvent, action: string) {
  if (action === 'add') {
    open.value = true;
  } else {
    //remove(targetKey as string);
  }
}

const screensStore = useScreensStore();
const { screens, nowScreen } = storeToRefs(screensStore);

const open = ref(false);
const inputText = ref('');

function handleOk() {
  const screenName = inputText.value;
  console.log(screenName);
  screensStore.newScreen(screenName);
  open.value = false;
}

function onChange(e: string) {
  const entitiesStore = useEntitiesStore();
  entitiesStore.setFocus('ENTITY_BUILTIN_Screen_' + e);
  nowScreen.value = e;
}
</script>

<template>
  <a-tabs
    :activeKey="nowScreen"
    style="height: 40px; z-index: 0"
    type="editable-card"
    @edit="onEdit"
    @change="onChange"
  >
    <a-tab-pane :key="screen.id" :tab="screen.name" v-for="screen in screens" />
  </a-tabs>
  <!-- 屏幕名称输入 -->
  <a-modal title="屏幕名称" v-model:open="open" @ok="handleOk">
    <a-input v-model:value="inputText" placeholder="请输入屏幕名称" />
  </a-modal>
</template>

<style scoped></style>
