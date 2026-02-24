<script setup lang="ts">
import { useScreensStore } from '@/stores/screens';
import { theme } from 'ant-design-vue';
const { useToken } = theme;
const { token } = useToken();
const props = defineProps<{
  label: string;
  icon: string;
  type: string;
}>();

function handleDragstart(event: DragEvent) {
  event.dataTransfer?.setData('WIDGET_TYPE', props.type);
}

function handleClick() {
  const screensStore = useScreensStore();
  screensStore.addEntity(props.type, 0, 0);
}
</script>

<template>
  <div class="widgets-box-item" draggable="true" @dragstart="handleDragstart" @click="handleClick">
    <img class="icon" :src="icon" alt="widget icon" />
    <span class="text">{{ label }}</span>
  </div>
</template>

<style scoped>
.widgets-box-item {
  width: 60px;
  height: 56px;
  display: flex;
  flex-direction: column;
  cursor: grab;
  padding-bottom: 4px;
  margin-bottom: 14px;
  vertical-align: middle;
  border-radius: 8px;
  border: 1px solid v-bind('token.colorBorder');
  /*color: #61626b;*/
  /*background-color: #fff;*/
  transition:
    transform 0.1s ease-in-out,
    box-shadow 0.1s ease-in-out,
    -webkit-transform 0.1s ease-in-out;
}

.widgets-box-item:hover {
  background: v-bind('token.colorPrimary');
  border-color: v-bind('token.colorPrimaryBorder');
  color: #fff;
  box-shadow:
    0 5px 12px 0 rgba(81, 47, 140, 0.26),
    0 2px 4px 0 rgba(36, 35, 190, 0.17);
  transform: translateY(-1px);
}

.icon {
  display: block;
  text-align: center;
  font-size: 20px;
  height: 20px;
  width: 20px;
  line-height: 24px;
  margin: 6px auto 2px;
  background-color: #ffffff;
  pointer-events: none;
  object-fit: contain;
}

.text {
  font-size: 12px;
  transform: scale(0.9);
  text-align: center;
  flex: 1 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
