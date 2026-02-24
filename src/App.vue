<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import { theme } from 'ant-design-vue';
import logo from '@/assets/logo_text.png';
import { useConfigStore } from '@/stores/config';

const { darkAlgorithm, defaultAlgorithm } = theme;
const configStore = useConfigStore();
</script>

<template>
  <a-config-provider
    :theme="{
      algorithm: configStore.darkmode ? darkAlgorithm : defaultAlgorithm,
      token: configStore.themeToken
    }"
  >
    <a-watermark
      :content="['Creation Project', '公开版本', '仅供学习', '43809926']"
      :zIndex="999999"
      :font="{ color: configStore.darkmode ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.08)' }"
    >
      <RouterView />
    </a-watermark>
  </a-config-provider>
</template>

<style scoped></style>
