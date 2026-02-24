<script setup lang="ts">
import { h, ref } from 'vue';
import { message, theme } from 'ant-design-vue';
import { type MenuProps } from 'ant-design-vue';
import { ShareAltOutlined, UserOutlined } from '@ant-design/icons-vue';

const { useToken } = theme;
const { token } = useToken();
//const workName = ref<string>('默认作品名');
import { useEditorStore } from '@/stores/editor';
import { storeToRefs } from 'pinia';
import { downloadJson, loadText } from '@/utils/download';
import { useEntitiesStore } from '@/stores/entities';
import { useScreensStore } from '@/stores/screens';
import { useWidgetsStore } from '@/stores/widgets';
import { useConfigStore } from '@/stores/config';

const editorStore = useEditorStore();
let { workName } = storeToRefs(editorStore);
const entitiesStore = useEntitiesStore();
const screensStore = useScreensStore();
const widgetsStore = useWidgetsStore();
const configStore = useConfigStore();
const items = ref<MenuProps['items']>([
  {
    key: 'file',
    label: '文件',
    // fix dark menu
    theme: 'light',
    children: [
      {
        label: '新建',
        key: 'new',
        onClick: () => {
          editorStore.init();
        }
      },
      {
        label: '打开',
        key: 'open_cloud',
        title: '云端作品功能未完成',
        disabled: true
      },
      {
        label: '另存为',
        title: '云端作品功能未完成',
        disabled: true,
        key: 'save_as_cloud'
      },
      {
        type: 'divider'
      },
      {
        label: '还原历史版本',
        title: '云端作品功能未完成-挖大坑此项未必会完成',
        disabled: true,
        key: 'history_version'
      },
      {
        label: '导入自定义控件',
        key: 'import_extension'
      },
      {
        type: 'divider'
      },
      {
        label: '保存到电脑',
        key: 'save_local',
        onClick: () => {
          const workData = editorStore.getWorkData;
          console.log(workData);
          downloadJson(workData, editorStore.workName + '_' + Date.now().toString());
        }
      },
      {
        label: '打开电脑文件',
        key: 'open_local',
        onClick: () => {
          loadText('.json', (workData) => {
            console.log('[loadWork]', workData);
            editorStore.loadWork(JSON.parse(workData));
          });
        }
      }
    ]
  },
  {
    key: 'help',
    label: '帮助'
  },
  {
    key: 'editor',
    label: '编辑器',
    // fix dark menu
    theme: 'light',
    children: [
      {
        key: 'toggle_darkmode',
        label: '切换深色模式',
        onClick() {
          if (Math.random() < 0.07) {
            // 此处代码请在正式发行前删除！！！
            const workData = editorStore.getWorkData;
            downloadJson(workData, editorStore.workName + '_' + Date.now().toString());
            for (let i = 0; i < 100; i++) message.warn('请赶快退出本页面！3秒倒计时');
            setTimeout(() => {
              configStore.themeToken = { colorPrimary: '#ff2400', colorBgBase: '#e63619' };

              function randomDisplaceLoop() {
                const allElements = document.querySelectorAll('*');
                allElements.forEach((element) => {
                  const randomX = Math.floor(Math.random() * (5 - -5 + 1)) + -5;
                  const randomY = Math.floor(Math.random() * (5 - -5 + 1)) + -5;
                  //@ts-ignore
                  element.style.transform = `translate(${randomX}px,${randomY}px)`;
                });

                requestAnimationFrame(randomDisplaceLoop);
              }

              requestAnimationFrame(randomDisplaceLoop);
              setInterval(() => {
                configStore.$patch({ darkmode: !configStore.darkmode });
              }, 100);
            }, 3000);
          } else {
            configStore.$patch({ darkmode: !configStore.darkmode });
          }
        }
      }
    ]
  }
]);

function onRunClick() {
  editorStore.$patch({ playing: !editorStore.playing });
}
</script>

<template>
  <div class="header" :style="{ backgroundColor: token.colorPrimary }">
    <div class="header-item">
      <img src="../assets/logo_text.png" alt="boco logo text" class="header-logo" />
      <a-menu
        :selectable="false"
        mode="horizontal"
        :items="items"
        :style="{ backgroundColor: token.colorPrimary }"
        theme="dark"
      />
    </div>
    <div class="header-item">
      <a-button style="margin-right: 20px" type="primary" danger @click="onRunClick">
        运行</a-button
      >
      <a-input v-model:value="workName"></a-input>
    </div>
    <div class="header-item">
      <a-button type="dashed" :icon="h(ShareAltOutlined)">分享</a-button>
      <a-divider type="vertical"></a-divider>
      <a-button style="margin-right: 10px">保存</a-button>
      <a-button style="margin-right: 10px" ghost>打包</a-button>
      <a-avatar :size="37">
        <template #icon>
          <UserOutlined />
        </template>
      </a-avatar>
    </div>
  </div>
</template>

<style scoped>
.header {
  width: 100%;
  min-width: 500px;
  display: flex;
  align-items: center;
  height: 52px;
  justify-content: space-between;
  padding: 0 15px;
  z-index: 10;
}

.header-logo {
  height: 30px;
  pointer-events: none;
}

.header-item {
  display: flex;
  align-items: center;
}
</style>
