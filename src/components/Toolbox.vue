<script setup lang="ts">
import { computed, ref } from 'vue';
import type { CollapseProps } from 'ant-design-vue';
import ToolboxItem from '@/components/ToolboxItem.vue';
import { useEntitiesStore } from '@/stores/entities';
import { storeToRefs } from 'pinia';
import { useWidgetsStore } from '@/stores/widgets';
import { theme } from 'ant-design-vue';

const widgetsStore = useWidgetsStore();
const entitiesStore = useEntitiesStore();
const {
  entitiesIdByScreen,
  entitiesData,
  focus,
  commonEntitiesId,
  uiEntitiesIdByScreen,
  featureEntitiesIdByScreen
} = storeToRefs(entitiesStore);
const { widgets } = storeToRefs(widgetsStore);
const { useToken } = theme;
const { token } = useToken();
</script>

<template>
  <a-collapse
    :defaultActiveKey="['ui', 'common', 'feature']"
    :bordered="false"
    size="small"
    class="toolbox"
  >
    <a-collapse-panel header="通用" key="common">
      <ToolboxItem
        v-for="entityId in commonEntitiesId"
        :id="entityId"
        :color="entitiesData[entityId].color"
        :icon="widgets[entitiesData[entityId].type][0].icon"
        :name="entitiesData[entityId].name"
      />
    </a-collapse-panel>

    <a-collapse-panel header="界面" key="ui">
      <ToolboxItem
        v-for="entityId in uiEntitiesIdByScreen"
        :id="entityId"
        :color="entitiesData[entityId].color"
        :icon="widgets[entitiesData[entityId].type][0].icon"
        :name="entitiesData[entityId].name"
      />
    </a-collapse-panel>

    <a-collapse-panel header="功能" key="feature">
      <ToolboxItem
        v-for="entityId in featureEntitiesIdByScreen"
        :id="entityId"
        :color="entitiesData[entityId].color"
        :icon="widgets[entitiesData[entityId].type][0].icon"
        :name="entitiesData[entityId].name"
      />
    </a-collapse-panel>
  </a-collapse>
</template>

<style scoped>
.toolbox {
  width: 180px;
  height: calc(100vh - 52px);
  background-color: v-bind('token.colorBgLayout');
  overflow-y: scroll;
  min-width: 150px;
  border-right: 1px solid v-bind('token.colorBorder');
  border-left: 1px solid v-bind('token.colorBorder');
  border-radius: 0;
}

.toolbox::-webkit-scrollbar {
  width: 0 !important;
}

:deep(.ant-collapse-item) {
  width: 180px;
}

:deep(.ant-collapse-header-text) {
  margin-inline-end: unset !important;
  flex: unset !important;
}

:deep(.ant-collapse-header) {
  margin: 12px 16px;
  width: calc(100% - 32px);
  height: 32px;
  display: flex;
  align-items: center !important;
  justify-items: center !important;
  transition:
    all 0.2s,
    visibility 0s !important;
  border-radius: 4px !important;
}

:deep(.ant-collapse-header:hover) {
  background-color: #1677ff;
  border-radius: 4px !important;
}
:deep(.ant-collapse-content-box) {
  padding: 16px 10px !important;
}
</style>
