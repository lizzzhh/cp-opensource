<script setup lang="ts">
import { ref } from 'vue';
import WidgetsBoxItem from './WidgetsBoxItem.vue';
import { storeToRefs } from 'pinia';
import { useWidgetsStore } from '@/stores/widgets';
import { theme } from 'ant-design-vue';

const { useToken } = theme;
const { token } = useToken();
const widgetsStore = useWidgetsStore();
const tabActiveKey = ref('builtin');
const { widgetsTypeSortedByCategory } = storeToRefs(widgetsStore);

const builtinActiveKey = ref(Object.keys(widgetsStore.widgetsTypeSortedByCategory.builtin));

console.log(Object.keys(widgetsStore.widgetsTypeSortedByCategory.builtin));
</script>

<template>
  <div :style="{ height: '100%', width: '145px', backgroundColor: token.colorBgElevated }">
    <a-tabs v-model:activeKey="tabActiveKey" centered>
      <a-tab-pane tab="基础" key="builtin">
        <a-collapse
          style="width: 100%; padding: 0; border-radius: 0; margin-top: -16px"
          v-model:activeKey="builtinActiveKey"
        >
          <a-collapse-panel
            :header="category"
            :style="{ padding: 0 }"
            :key="category"
            v-for="(widgets, category) in widgetsTypeSortedByCategory.builtin"
          >
            <div class="list_double_column">
              <template v-for="widget in widgets">
                <WidgetsBoxItem :label="widget.label" :icon="widget.icon" :type="widget.type" />
              </template>
            </div>
          </a-collapse-panel>
        </a-collapse>
      </a-tab-pane>

      <a-tab-pane tab="拓展" key="other">
        <a-collapse style="width: 100%; padding: 0; border-radius: 0; margin-top: -16px">
          <a-collapse-panel
            :header="category"
            style="padding: 0"
            v-for="(widgets, category) in widgetsTypeSortedByCategory.other"
          >
            <div class="list_double_column">
              <template v-for="widget in widgets">
                <WidgetsBoxItem :label="widget.label" :icon="widget.icon" :type="widget.type" />
              </template>
            </div>
          </a-collapse-panel>
        </a-collapse>
      </a-tab-pane>
      <!--      </a-tab-pane>-->
      <!--      <a-tab-pane key="1" tab="基础">-->
      <!--        <a-collapse style="width: 100%;padding: 0;border-radius: 0;margin-top: -16px">-->

      <!--          <a-collapse-panel key="1" header="界面" style="padding: 0">-->
      <!--            <div class="list_double_column">-->
      <!--              <WidgetsBoxItem></WidgetsBoxItem>-->
      <!--              <WidgetsBoxItem></WidgetsBoxItem>-->
      <!--              <WidgetsBoxItem></WidgetsBoxItem>-->
      <!--            </div>-->

      <!--          </a-collapse-panel>-->
      <!--          <a-collapse-panel key="2" header="界面">-->
      <!--            <div class="list_double_column">-->
      <!--              <WidgetsBoxItem></WidgetsBoxItem>-->
      <!--              <WidgetsBoxItem></WidgetsBoxItem>-->
      <!--              <WidgetsBoxItem></WidgetsBoxItem>-->
      <!--            </div>-->

      <!--          </a-collapse-panel>-->
      <!--          <a-collapse-panel key="3" header="界面">-->
      <!--            <div class="list_double_column">-->
      <!--              <WidgetsBoxItem></WidgetsBoxItem>-->
      <!--              <WidgetsBoxItem></WidgetsBoxItem>-->
      <!--              <WidgetsBoxItem></WidgetsBoxItem>-->
      <!--            </div>-->

      <!--          </a-collapse-panel>-->
      <!--        </a-collapse>-->
      <!--      </a-tab-pane>-->
      <!--      <a-tab-pane key="2" tab="拓展">拓展</a-tab-pane>-->
    </a-tabs>
  </div>
</template>

<style scoped>
.list_double_column {
  margin: -16px;
  padding: 8px 8px 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
</style>
