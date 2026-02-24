<script setup lang="ts">
import * as Blockly from 'blockly';
import * as zh_hans from 'blockly/msg/zh-hans';
import { onMounted, ref, watch } from 'vue';
import { useEditorStore } from '@/stores/editor';
import { storeToRefs } from 'pinia';
import { useWidgetsStore } from '@/stores/widgets';
import { useEntitiesStore } from '@/stores/entities';
import { javascriptGenerator } from 'blockly/javascript';
import { blocklyHooks } from '@/utils/blocklyHooks';
import { boxyRenderer, boxyTheme } from '@/utils/blocklyTheme';
import { useScreensStore } from '@/stores/screens';
import { WorkspaceSvg } from 'blockly';
import { theme } from 'ant-design-vue';
const { useToken } = theme;
const { token } = useToken();
Blockly.setLocale(zh_hans);
boxyRenderer();
boxyTheme(token);
blocklyHooks();
const blocklyDiv = ref<HTMLElement | null>(null);
let workspace: null | any = null;
let notSetHide = false;
onMounted(() => {
  if (!blocklyDiv.value) return;
  workspace = Blockly.inject(blocklyDiv.value, {
    toolbox: {
      kind: 'categoryToolbox',
      contents: []
    },
    media: '/media',
    trashcan: false,
    zoom: {
      controls: true,
      wheel: true,
      startScale: 0.8,
      maxScale: 1.4,
      minScale: 0.5
    },
    move: {
      scrollbars: true,
      drag: true,
      wheel: true
    },
    grid: {
      spacing: 20,
      length: 20,
      colour: token.value.colorBorder,
      snap: true
    },
    theme: 'boxy',
    renderer: 'boxy'
  });
  const hideOld = workspace?.getToolbox()?.getFlyout()?.hide;
  workspace.getToolbox().getFlyout().hide = () => {
    if (!notSetHide) editorStore.blocklyFlyout = false;
    if (hideOld) {
      hideOld.call(workspace?.getToolbox()?.getFlyout());
    }
  };
  //window.workspace = workspace;
  watch(token, () => {
    if (workspace) {
      workspace.themeManager_.theme.componentStyles.workspaceBackgroundColour =
        token.value.colorBgElevated;
      workspace.setTheme(workspace.themeManager_.theme);
      workspace.grid.line1.attributes.stroke.value = token.value.colorBorder;
      workspace.grid.line2.attributes.stroke.value = token.value.colorBorder;
    }
  });
});
const editorStore = useEditorStore();
const { blocklyFlyout } = storeToRefs(editorStore);
const widgetsStore = useWidgetsStore();
const widgets = widgetsStore.widgets;
const entitiesStroe = useEntitiesStore();
const { focus, entitiesData } = storeToRefs(entitiesStroe);
watch(blocklyFlyout, (_blocklyFlyout) => {
  if (workspace) {
    console.log('[Codespace]watchFlyout._blocklyFlyout=', _blocklyFlyout);
    if (_blocklyFlyout) {
      notSetHide = true;
      const nowEntityType = entitiesData.value[focus.value].type;
      workspace
        .getToolbox()
        ?.getFlyout()
        ?.show(
          widgets[nowEntityType][1].prototype._getBlocklyFlyoutDef(
            widgets[nowEntityType][0],
            focus.value
          )
        );
      notSetHide = false;
    } else {
      notSetHide = false;
      workspace.getToolbox()?.getFlyout()?.hide();
    }
    console.log(javascriptGenerator.workspaceToCode(workspace));
  }
});

function syncShow() {
  const elFlyout = document.getElementsByClassName('blocklyFlyout')[0] as HTMLElement;
  if (elFlyout) {
    if (blocklyFlyout.value) {
      elFlyout.style.left = '8px';
    } else {
      elFlyout.style.left = '-600px';
    }
  }
}

const screenStore = useScreensStore();
const { nowScreen, screens, nowScreenData } = storeToRefs(screenStore);
onMounted(() => {
  syncShow();
  watch(blocklyFlyout, () => {
    syncShow();
  });
  watch(focus, () => {
    notSetHide = true;
    const nowEntityType = entitiesData.value[focus.value].type;
    workspace
      .getToolbox()
      ?.getFlyout()
      ?.show(
        widgets[nowEntityType][1].prototype._getBlocklyFlyoutDef(
          widgets[nowEntityType][0],
          focus.value
        )
      );
    notSetHide = false;
  });
  watch(nowScreen, (newNowScreen, oldValue) => {
    const oldScreen = screens.value.find((i) => i.id === oldValue);
    if (oldScreen) oldScreen.blocks = Blockly.serialization.workspaces.save(workspace);
    if (nowScreenData.value) {
      Blockly.serialization.workspaces.load(nowScreenData.value.blocks, workspace);
    }
  });
  workspace.addChangeListener((event: any) => {
    console.log(event);
    if (nowScreenData.value)
      nowScreenData.value.blocks = Blockly.serialization.workspaces.save(workspace);
  });
  window.addEventListener('resize', () => {
    setTimeout(() => {
      workspace?.resize();
    }, 1000);
  });
});
</script>

<template>
  <div ref="blocklyDiv" class="blocklyDiv"></div>
</template>

<style scoped>
.blocklyDiv {
  width: 100%;
  height: 100%;
}

:deep(.blocklyFlyout) {
  display: block !important;
  position: absolute;
  top: 8px;
  left: 8px;
  bottom: 8px;
  height: calc(100% - 16px);
  background-color: #edf5ff;
  border-right: 1px solid #f2f2f2;
  width: 320px;
  overflow: hidden;
  box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.15);
  z-index: 0;
  border-radius: 4px;
  transition:
    left 0.2s,
    bottom 0.2s;
}

:deep(.blocklyFlyout:hover) {
  overflow: visible;
}

:deep(.blocklyFlyoutBackground) {
  opacity: 0;
}
</style>
