import { defineStore, storeToRefs } from 'pinia';
import { useWidgetsStore, type widgetsStore } from './widgets';
import { type entitiesStore, type entityData, useEntitiesStore } from './entities';
import { type screensStore, useScreensStore } from './screens';
import type { CpcType } from '@/utils/cpc';
import type { execProp } from '@/utils/widgets';

export interface playerStoreType {
  title: string;
  screenCode: Record<string, string>;
}

const entitiesStore = useEntitiesStore();
const screensStore = useScreensStore();
const widgetsStore = useWidgetsStore();
export const usePlayerStore = defineStore('editor', {
  state: (): playerStoreType => {
    return {
      title: 'Creation Project-Player',
      screenCode: {}
    };
  },
  getters: {},
  actions: {
    init() {
      screensStore.$reset();
      entitiesStore.$reset();
      entitiesStore.$patch({ playing: true });
      widgetsStore.$reset();
      widgetsStore.regBuiltinWidgets();
      this.$reset();
    },
    loadCpc(cpc: CpcType) {
      this.init();
      this.title = cpc.workName;
      screensStore.$patch({ screens: cpc.screens, nowScreen: cpc.screens[0].id });
      entitiesStore.loadEntitiesFromData(cpc.entitiesData);
      entitiesStore.setFocus('ENTITY_BUILTIN_Screen_' + cpc.screens[0].id);
      this.screenCode = cpc.blockCode;
      this.runScreenBlockCode(cpc.screens[0].id);
    },
    runScreenBlockCode(screenId: string) {
      let blockCodeFn = new Function('exec', this.screenCode[screenId]);
      blockCodeFn.call(null, async (props: execProp) => {
        return this.widgetExec(props);
      });
    },
    async widgetExec(props: execProp): Promise<any> {
      //logger.group('widgetExec', 'exec', props.WIDGET_ID, props.METHOD);
      //logger.info('widgetExec', 'props', props);
      if (props.NONAME) {
        console.log(widgetsStore.widgets[props.WIDGET_ID][0]);
        let returnValue = await widgetsStore.widgets[props.WIDGET_ID][1].prototype._callMethod(
          props,
          entitiesStore.entitiesData[props.WIDGET_ID],
          widgetsStore.widgets[props.WIDGET_ID][0]
        );
        console.log('[Widget]widgetExec. execProp,returnValue=', props, returnValue);
        // logger.primary('widgetExec', 'ReturnValue', returnValue);
        // logger.groupEnd('', '');
        return returnValue;
      } else if (entitiesStore.entitiesObjs[props.WIDGET_ID]) {
        // let dxBlock = this.dxConfig.getStore().getData().block.find(e => e.id === props.WIDGET_ID);
        // if (!dxBlock) {
        //     logger.error('widgetExec', 'NoDxBlock', props);
        //     return;
        // }
        // this.widgets[props.WIDGET_ID].__setProp = (propName, value) => {
        //     logger.primary('widgetExec', '__setProp', propName, value);
        //     let data = this.dxConfig.getStore().getData();
        //     data.block.map((block) => {
        //         if (block.id === props.WIDGET_ID) {
        //             block.props[propName] = value;
        //         }
        //     })
        //     this.dxConfig.getStore().setData(deepCopy(data));
        // }
        // this.widgets[props.WIDGET_ID].__config = this.dxConfig;
        let returnValue = await entitiesStore.entitiesObjs[props.WIDGET_ID]._callMethod(
          props,
          entitiesStore.entitiesData[props.WIDGET_ID],
          widgetsStore.widgets[entitiesStore.entitiesData[props.WIDGET_ID].type][0]
        );
        console.log('[Widget]widgetExec. execProp,returnValue=', props, returnValue);
        // logger.primary('widgetExec', 'ReturnValue', returnValue);
        // logger.groupEnd('', '');
        return returnValue;
      } else {
        console.error('[Widget]widgetExec error!(NoWidget) execProp=', props);
        // logger.error('widgetExec', 'NoWidget', props);
      }
      // logger.groupEnd('', '');
      return undefined;
    }
  }
});
