<script setup lang="ts">
import ScreenSelection from './ScreenSelection.vue';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useScreensStore } from '@/stores/screens';
import { storeToRefs } from 'pinia';
import Entity from './Entity.vue';

const props = defineProps<{
  player: boolean;
}>();
// 自动屏幕缩放代码功能
const scale = ref(1);
const updateScale = () => {
  if (window.innerHeight <= 550) {
    scale.value = 0.5;
  } else if (window.innerHeight <= 900) {
    scale.value = 0.8;
  } else {
    scale.value = 1;
  }
};

onMounted(() => {
  updateScale();
  window.addEventListener('resize', updateScale);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateScale);
});

const screensStore = useScreensStore();
const { nowScreenData, nowScreen } = storeToRefs(screensStore);

// 空间可以被拖转进入功能
const container = ref<HTMLInputElement | null>(null);
const stage = ref<HTMLInputElement | null>(null);

function handleDragover(event: DragEvent) {
  event.preventDefault(); // 阻止默认行为，允许放置
}

function handleDrop(event: DragEvent) {
  if (stage.value) {
    const stageRect = stage.value.getBoundingClientRect();
    const stageX = stageRect.left;
    const stageY = stageRect.top;
    let type: string = event.dataTransfer?.getData('WIDGET_TYPE') || '';
    const posX = event.pageX - stageX;
    const posY = event.pageY - stageY;
    console.log('[Screen]drop widget.type:', type, 'posX', posX, 'poxY', posY);
    screensStore.addEntity(type, posX, posY);
  }
}

import { useEntitiesStore } from '@/stores/entities';
import { theme } from 'ant-design-vue';

const entitiesStore = useEntitiesStore();
const { entitiesIdByScreen, entitiesData, focus } = storeToRefs(entitiesStore);

function handleMouseDown(event: any) {
  if (
    !props.player &&
    event.target.attributes &&
    event.target.attributes['data-screen'] &&
    event.target.attributes['data-screen'].value === 'screen'
  ) {
    entitiesStore.setFocus('ENTITY_BUILTIN_Screen_' + screensStore.nowScreen);
  }
}

const { useToken } = theme;
const { token } = useToken();
</script>

<template>
  <div class="screen-selection" v-if="!player">
    <ScreenSelection></ScreenSelection>
  </div>
  <div class="screen-container" ref="container" @dragover="handleDragover" @drop="handleDrop">
    <div
      class="screen-stage"
      :style="{
        transform: `scale(${scale})`,
        width: `${nowScreenData?.width}px`,
        height: `${nowScreenData?.height}px`
      }"
      ref="stage"
      data-screen="stage"
    >
      <div class="screen-tip" v-if="!player">
        <span v-if="focus === 'SCREEN'">
          {{ nowScreenData?.name }} 高:{{ nowScreenData?.height }}px 宽:{{ nowScreenData?.width }}px
          SID:{{ nowScreenData?.id }}
        </span>
        <span v-else>
          {{ entitiesData[focus].name }} 高:{{ entitiesData[focus].height }}px 宽:{{
            entitiesData[focus].width
          }}px X:{{ entitiesData[focus].left }}px Y:{{ entitiesData[focus].top }}px EID:{{
            entitiesData[focus].id
          }}
        </span>
      </div>
      <div
        class="screen"
        data-screen="screen"
        @mousedown="handleMouseDown"
        :style="{
          outline:
            focus === 'ENTITY_BUILTIN_Screen_' + screensStore.nowScreen && !player
              ? '2px solid #4af'
              : ''
        }"
      >
        <Entity v-for="entityId in entitiesIdByScreen" :entityId="entityId" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.screen-selection {
  height: 40px;
  width: 100%;
  background-color: v-bind('token.colorBgElevated');
}

.screen-container {
  position: relative;
  height: v-bind("player?'100%':'calc(100vh - 92px)'");
  width: 100%;
  overflow: hidden;
  user-select: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.screen-stage {
  position: relative;
  background-color: #fff;
  box-shadow: 0 2px 6px rgba(26, 15, 41, 0.3);
}

.screen {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: v-bind("player?'hidden':'visible'");
}

.screen-tip {
  position: absolute;
  left: 0;
  top: -4px;
  transform: translateY(-100%);
  color: v-bind('token.colorTextSecondary');
  z-index: 20;
  font-size: 12px;
  width: 100%;
  display: flex;
  justify-content: space-between;
}
</style>
