<script setup lang="ts">
import { type Component, computed, onMounted, ref, watch } from 'vue';
import { useEditorStore } from '@/stores/editor';
import { storeToRefs } from 'pinia';
import { CloseOutlined } from '@ant-design/icons-vue';
import StringInput from '@/form/StringInput.vue';

const editorStore = useEditorStore();
const { propFlyout } = storeToRefs(editorStore);
const elFlyout = ref<HTMLElement | null>(null);

function syncShow() {
  if (elFlyout.value) {
    if (propFlyout.value) {
      elFlyout.value.style.left = '8px';
    } else {
      elFlyout.value.style.left = '-600px';
    }
  }
}

onMounted(() => {
  syncShow();
  watch(propFlyout, () => {
    syncShow();
  });
});
import { useEntitiesStore } from '@/stores/entities';
import { useWidgetsStore } from '@/stores/widgets';
import { theme } from 'ant-design-vue';

const entitiesStore = useEntitiesStore();
const widgetsStore = useWidgetsStore();

const { focus, entitiesData, entitiesObjs } = storeToRefs(entitiesStore);
const formMap: Record<string, Component> = {
  string: StringInput
};
const entityType = computed(() => {
  return entitiesStore.entitiesData[focus.value].type;
});
const widgetTypeDef = computed(() => {
  return widgetsStore.widgets[entityType.value][0];
});
const { useToken } = theme;
const { token } = useToken();
</script>
<template>
  <div class="prop-flyout" ref="elFlyout">
    <div class="prop-flyout-header">
      <span>属性</span>
      <CloseOutlined class="prop-flyout-close-icon" @click="propFlyout = false" />
    </div>
    <div class="prop-flyout-content">
      <div class="prop-flyout-item">
        <p class="prop-flyout-label">名称:</p>
        <a-input
          v-model:value="entitiesData[focus].name"
          @change="(e: any) => entitiesObjs[focus]._onNameChange(e.target.value)"
        ></a-input>
      </div>
      <div class="prop-flyout-item" v-for="propDef in widgetTypeDef.props">
        <Component :is="formMap['string']" :entityId="focus" :propDef="propDef" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.prop-flyout {
  position: absolute;
  top: 8px;
  width: 320px;
  background: v-bind('token.colorBgElevated');
  overflow: hidden;
  border-radius: 4px;
  box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.15);
  z-index: 1;
  transition:
    left 0.2s,
    bottom 0.2s;
  bottom: 8px;
}

.prop-flyout-header {
  width: 100%;
  height: 36px;
  background-color: v-bind('token.colorBgContainer');
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 18px;
}

.prop-flyout-close-icon {
  color: #847da4;
  font-size: 16px;
  cursor: pointer;
}

.prop-flyout-content {
  padding: 0 6px 35px;
}

.prop-flyout-item {
  padding: 14px 12px;
  border-bottom: 1px solid v-bind('token.colorBorder');
}

.prop-flyout-label {
  margin-right: 18px;
  line-height: 32px;
  font-size: 12px;
  white-space: nowrap;
  margin-bottom: 0;
}
</style>
