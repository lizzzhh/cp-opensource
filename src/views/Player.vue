<script setup lang="ts">
import Screens from '@/components/Screens.vue';
import { usePlayerStore } from '@/stores/player';
import { queryURLParams } from '@/utils/url';
import axios from 'axios';
const playerStore = usePlayerStore();
console.log();
const cpcUrl = queryURLParams(location.href, 'cpcUrl');
axios.get(cpcUrl).then((res) => {
  playerStore.loadCpc(res.data);
  console.log(res.data);
});
</script>

<template>
  <div class="player">
    <Screens :player="true"></Screens>
  </div>
</template>

<style scoped>
.player {
  height: 100vh;
  width: 100vw;
  /*test color*/
  backdrop-filter: blur(100px);
}
</style>
