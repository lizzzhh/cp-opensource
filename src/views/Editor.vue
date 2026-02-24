<script setup lang="ts">
import Header from '@/components/Header.vue';
import { theme } from 'ant-design-vue';
import { ref } from 'vue';
import WidgetsBox from '@/components/WidgetsBox.vue';
import Screens from '@/components/Screens.vue';
import { useEditorStore } from '@/stores/editor';
import ToolboxItem from '@/components/ToolboxItem.vue';
import Toolbox from '@/components/Toolbox.vue';
import PropFlyout from '@/components/PropFlyout.vue';
import { useWidgetsStore } from '@/stores/widgets';
import Codespace from '@/components/Codespace.vue';
import { storeToRefs } from 'pinia';

const { useToken } = theme;
const { token } = useToken();

const siderWidth = ref(560); // 默认宽度
let isResizing = false;
let startX = 0;

const startResize = (event: MouseEvent | TouchEvent) => {
  isResizing = true;
  startX = (event as MouseEvent).clientX || (event as TouchEvent).touches[0].clientX;
  document.addEventListener('mousemove', onResize);
  document.addEventListener('mouseup', stopResize);
};

const onResize = (event: MouseEvent | TouchEvent) => {
  if (!isResizing) return;
  const currentX = (event as MouseEvent).clientX || (event as TouchEvent).touches[0].clientX;
  const dx = currentX - startX;
  siderWidth.value += dx;
  startX = currentX;
  let myEvent = new Event('resize');
  window.dispatchEvent(myEvent);
};

const stopResize = () => {
  isResizing = false;
  document.removeEventListener('mousemove', onResize);
  document.removeEventListener('mouseup', stopResize);
  let myEvent = new Event('resize');
  window.dispatchEvent(myEvent);
};

const showScreens = ref(true);
const showBlockly = ref(true);
const editorStore = useEditorStore();
editorStore.init();
const { darkAlgorithm, defaultAlgorithm } = theme;
const { playing } = storeToRefs(editorStore);
</script>

<template>
  <a-layout>
    <a-layout-header style="padding: 0; height: 52px; overflow: hidden; z-index: 10">
      <Header></Header>
    </a-layout-header>

    <a-layout style="height: calc(100vh - 52px); transition: all 0s">
      <a-layout-sider
        :width="showScreens && showBlockly ? siderWidth : '100%'"
        style="background-color: #eee; z-index: 2; transition: all 0s"
        v-if="showScreens"
      >
        <a-layout style="height: calc(100vh - 52px)">
          <a-layout-sider style="height: calc(100vh - 52px)" width="145px">
            <WidgetsBox></WidgetsBox>
          </a-layout-sider>

          <a-layout-content style="height: calc(100vh - 52px)">
            <Screens :player="false"></Screens>
          </a-layout-content>
        </a-layout>
        <iframe
          v-if="playing"
          :src="'/player?cpcUrl=' + editorStore.getCpcUrl()"
          style="all: unset; width: 100%; height: 100%; position: absolute; left: 0; top: 0"
        />
      </a-layout-sider>

      <div
        class="sider-size-changer"
        :style="{ backgroundColor: token.colorPrimaryTextHover, zIndex: 3 }"
        @mousedown="startResize"
        v-if="showBlockly && showScreens && !playing"
      ></div>

      <a-layout-content
        style="background-color: v-bind('token.colorBgElevated'); z-index: 1; transition: all 0s"
        v-if="showBlockly"
      >
        <a-layout style="height: calc(100vh - 52px)">
          <a-layout-sider
            style="
              height: calc(100vh - 52px);
              background-color: v-bind('token.colorBgElevated');
              z-index: 2;
            "
            width="180px"
          >
            <Toolbox />
          </a-layout-sider>

          <a-layout-content style="height: calc(100vh - 52px); position: relative; z-index: 1">
            <PropFlyout></PropFlyout>
            <Codespace />
            <!--              <pre style="overflow: scroll; max-height: calc(100vh - 52px)">{{-->
            <!--                JSON.stringify(editorStore.getWorkData, null, 2)-->
            <!--              }}</pre>-->
          </a-layout-content>
        </a-layout>
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<style scoped>
.sider-size-changer {
  width: 2px;
  margin-right: -2px;
  height: calc(100vh - 52px);
  cursor: ew-resize;
}

.sider-size-changer:hover {
  outline: 2px solid v-bind('token.colorPrimaryHover');
}
</style>
<style>
html,
body,
:root {
  min-width: 1280px;
  min-height: 640px;
}
</style>
