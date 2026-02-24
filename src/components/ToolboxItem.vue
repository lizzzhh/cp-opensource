<script setup lang="ts">
import { computed, ref } from 'vue';
import { useEntitiesStore } from '@/stores/entities';
import { storeToRefs } from 'pinia';
import { useEditorStore } from '@/stores/editor';
import { useWidgetsStore } from '@/stores/widgets';

const entitiesStore = useEntitiesStore();
const editorStore = useEditorStore();
import { PicRightOutlined, EyeOutlined } from '@ant-design/icons-vue';
import { theme } from 'ant-design-vue';

const { entitiesIdByScreen, entitiesData, focus } = storeToRefs(entitiesStore);
const { blocklyFlyout, propFlyout } = storeToRefs(editorStore);
const props = defineProps<{
  icon: string;
  name: string;
  id: string;
  color: string;
}>();

const { useToken } = theme;
const { token } = useToken();
const backgroundColor = computed(() => {
  if (focus.value === props.id && (blocklyFlyout.value || propFlyout.value)) return props.color;
  if (hover.value || focus.value === props.id) return props.color + '44';
  return token.value.colorBgElevated;
});
const textColor = computed(() => {
  if (focus.value === props.id && (blocklyFlyout.value || propFlyout.value)) return '#ffffff';
  return token.value.colorText;
});
const hover = ref(false);
const widgetStore = useWidgetsStore();

function onItemClick() {
  console.log('[ToolboxItem]onClick. id=', props.id);
  editorStore.toggleBlocklyFlyout(props.id);
}

function onVisibilityIconClick(event: MouseEvent) {
  event.stopPropagation();
}

function onPropIconClick(event: MouseEvent) {
  event.stopPropagation();
  editorStore.togglePropFlyout(props.id);
}

function onContextMenu() {
  console.log('[ToolboxItem]onContextMenu. id=', props.id);
}

const type = computed(() => {
  return widgetStore.widgets[entitiesData.value[props.id].type][0];
});
</script>

<template>
  <div
    class="toolbox-item"
    :style="{
      backgroundColor: backgroundColor
    }"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    @click="onItemClick"
    @contextmenu="onContextMenu"
  >
    <div class="toolbox-item-icon">
      <img :src="icon" alt="toolbox-item-icon" width="24px" height="24px" />
    </div>
    <span
      :style="{
        color: textColor
      }"
      class="toolbox-item-text"
    >
      {{ name }}
    </span>
    <div class="visibility-icon" @click="onVisibilityIconClick" v-if="type.visibleWidget">
      <EyeOutlined
        :style="{
          color: textColor
        }"
      />
    </div>
    <div class="prop-icon" @click="onPropIconClick" v-if="!type.noPropFlyout">
      <PicRightOutlined
        :style="{
          color: textColor
        }"
      />
    </div>
  </div>
</template>

<style scoped>
.toolbox-item:hover {
  .prop-icon {
    visibility: visible;
  }

  .visibility-icon {
    visibility: visible;
  }
}

.prop-icon {
  visibility: hidden;
  width: 24px;
  height: 24px;
  right: 10px;
  position: absolute;
  display: flex;
  align-items: center;
  border-radius: 4px;
  justify-content: center;
  transition: background-color 0.1s linear;
}

.prop-icon:hover {
  background-color: #ffffff88;
}

.visibility-icon {
  visibility: hidden;
  width: 24px;
  height: 24px;
  right: 35px;
  position: absolute;
  display: flex;
  align-items: center;
  border-radius: 4px;
  justify-content: center;
  transition: background-color 0.1s linear;
}

.visibility-icon:hover {
  background-color: #ffffff88;
}

.toolbox-item {
  position: relative;
  width: 100%;
  height: 32px;
  display: flex;
  align-items: center;
  border-radius: 4px;
  margin: 0 0 6px 0;
  transition:
    all 0.2s,
    visibility 0s;
}

.toolbox-item-icon {
  width: 24px;
  height: 24px;
  min-width: 24px;
  background-color: #ffffff;
  margin: 0 7px;
  border-radius: 4px;
  overflow: hidden;
}

.toolbox-item-text {
  align-items: center;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  word-break: break-all;
}
</style>
