import { defineStore } from 'pinia';
import { nanoid } from 'nanoid';
import { useWidgetsStore } from './widgets';
import { useScreensStore } from './screens';
import { widgetClass } from '@/utils/widgets';
import { ref } from 'vue';

//Entities 特指全局实体！！！

export interface entityData {
  type: string;
  id: string;
  name: string;
  width: number;
  height: number;
  top: number;
  left: number;
  rotateAble: boolean;
  rotate: number;
  props: Record<string, any>;
  index: number;
  hidden: boolean;
  screenId: string[];
  overflow: string;
  color: string;
  //  transform: string;
}

export interface entitiesStore {
  entitiesData: Record<string, entityData>;
  entitiesObjs: Record<string, widgetClass>;
  focus: string;
  playing: boolean;
}

export const useEntitiesStore = defineStore('entities', {
  state: (): entitiesStore => {
    return {
      entitiesData: {},
      entitiesObjs: {},
      focus: 'ENTITY_BUILTIN_Screen',
      playing: false
    };
  },
  getters: {
    entitiesIdByScreen(state) {
      const screensStore = useScreensStore();
      return Object.keys(state.entitiesData).filter((index) => {
        if (
          state.entitiesData[index].screenId.includes(screensStore.nowScreen) ||
          state.entitiesData[index].screenId.includes('ALL_SCREEN')
        )
          return index;
      });
    },
    commonEntitiesId(state) {
      const widgetsStore = useWidgetsStore();
      return Object.keys(state.entitiesData).filter((index) => {
        if (widgetsStore.widgets[state.entitiesData[index].type][0].common) return index;
      });
    },
    uiEntitiesIdByScreen(state) {
      const screensStore = useScreensStore();
      const widgetsStore = useWidgetsStore();
      return Object.keys(state.entitiesData).filter((index) => {
        const [widgetType] = widgetsStore.widgets[state.entitiesData[index].type];
        if (
          widgetType.visibleWidget &&
          (state.entitiesData[index].screenId.includes(screensStore.nowScreen) ||
            state.entitiesData[index].screenId.includes('ALL_SCREEN'))
        )
          return index;
      });
    },
    featureEntitiesIdByScreen(state) {
      const screensStore = useScreensStore();
      const widgetsStore = useWidgetsStore();
      return Object.keys(state.entitiesData).filter((index) => {
        const [widgetType] = widgetsStore.widgets[state.entitiesData[index].type];
        if (
          !widgetType.visibleWidget &&
          !widgetsStore.widgets[state.entitiesData[index].type][0].common &&
          (state.entitiesData[index].screenId.includes(screensStore.nowScreen) ||
            state.entitiesData[index].screenId.includes('ALL_SCREEN'))
        )
          return index;
      });
    }
  },
  actions: {
    addEntity(type: string, poxX: number, poxY: number, nowScreen: string) {
      const widgetsStore = useWidgetsStore();
      if (!widgetsStore.widgets[type]) {
        console.error(
          '!ERROR[EntitiesStore]widgetNotFound! type:',
          type,
          'widgets:',
          widgetsStore.widgets
        );
      }
      const [widgetType, widgetClass] = widgetsStore.widgets[type];
      let id = '';
      if (!widgetType.staticWidget && !widgetType.global) id = 'ENTITY_' + nanoid();
      else if (widgetType.staticWidget && !widgetType.global)
        id = 'ENTITY_' + widgetType.type + '_' + nowScreen;
      else id = 'ENTITY_' + widgetType.type;
      const screenId = [];
      if (widgetType.global) {
        screenId.push('ALL_SCREEN');
      } else {
        screenId.push(nowScreen);
      }
      this.entitiesData[id] = {
        type: type,
        id,
        name: widgetType.label,
        width: widgetType?.default?.width || 50,
        height: widgetType?.default?.height || 50,
        top: poxY,
        left: poxX,
        rotateAble: true,
        props: {},
        index: this.entitiesIdByScreen.length,
        hidden: false,
        screenId: screenId,
        overflow: 'hidden',
        rotate: 0,
        color: '#d358ff'
        //transform: ''
      };
      this.initEntityObj(id);
      this.entitiesData[id].props = this.entitiesObjs[id]._getDefaultProps();
      this.entitiesObjs[id]._parseProps(this.entitiesData[id].props);
      this.setFocus(id);
      console.log('[Entities]addEntity.id=', id, 'type=', type, 'data=', this.entitiesData[id]);
      return id;
    },
    setFocus(id: string) {
      console.log('[Entities]setFocus.id=', id);
      this.focus = id;
    },
    initEntityObj(id: string) {
      const widgetsStore = useWidgetsStore();
      const [widgetType, widgetClass] = widgetsStore.widgets[this.entitiesData[id].type];
      this.entitiesObjs[id] = new widgetClass();
      this.entitiesObjs[id]._saveWidgetType(widgetType);
      this.entitiesObjs[id]._id = id;
      this.entitiesObjs[id]._screen = this.entitiesData[id].screenId;
      if (this.playing) {
        // 不是运行环境不设置setProp!!
        this.entitiesObjs[id]._saveSetProp((key: string, value: any) => {
          this.entitiesData[id].props[key] = value;
          this.entitiesObjs[id]._parseProps(this.entitiesData[id].props);
        });
      }
      this.entitiesObjs[id]._afterEntityInit();
    },
    loadEntitiesFromData(entities: entityData[]) {
      entities.forEach((entity) => {
        this.entitiesData[entity.id] = entity;
        this.initEntityObj(entity.id);
        this.entitiesObjs[entity.id]._parseProps(this.entitiesData[entity.id].props);
      });
    }
  }
});
