import { defineStore, storeToRefs } from 'pinia';
import { useWidgetsStore, type widgetsStore } from './widgets';
import { type entitiesStore, type entityData, useEntitiesStore } from './entities';
import { type screensStore, useScreensStore } from './screens';
import type { CpcType } from '@/utils/cpc';
import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';

export interface editorStoreType {
  workName: string;
  //flyout: 'none' | 'blockly' | 'props';
  blocklyFlyout: boolean;
  propFlyout: boolean;
  playing: boolean;
}

export interface workData {
  name: string;
  widgetsCode: widgetsStore['widgetsCode'];
  entitiesData: entityData[];
  screens: screensStore['screens'];
}

const entitiesStore = useEntitiesStore();
const screensStore = useScreensStore();
const widgetsStore = useWidgetsStore();
export const useEditorStore = defineStore('editor', {
  state: (): editorStoreType => {
    return {
      workName: '默认作品名称',
      //flyout: 'none'
      blocklyFlyout: false,
      propFlyout: false,
      playing: false
    };
  },
  getters: {
    getWorkData: (state): workData => {
      const { widgetsCode } = useWidgetsStore();
      const { entitiesData } = useEntitiesStore();
      const arrEntitiesData = [];
      for (let i in entitiesData) {
        arrEntitiesData.push(entitiesData[i]);
      }
      const { screens } = useScreensStore();
      return {
        name: state.workName,
        widgetsCode: widgetsCode,
        entitiesData: arrEntitiesData,
        screens
      };
    }
  },
  actions: {
    init() {
      screensStore.$reset();
      entitiesStore.$reset();
      widgetsStore.$reset();
      widgetsStore.regBuiltinWidgets();
      this.$reset();
    },
    loadWork(workData: workData) {
      this.init();
      this.workName = workData.name;
      screensStore.$patch({ screens: workData.screens, nowScreen: workData.screens[0].id });
      entitiesStore.loadEntitiesFromData(workData.entitiesData);
      entitiesStore.setFocus('ENTITY_BUILTIN_Screen_' + workData.screens[0].id);
    },
    toggleBlocklyFlyout(id: string) {
      const entitiesStore = useEntitiesStore();
      const widgetsStore = useWidgetsStore();

      const typeID = entitiesStore.entitiesData[id].type;
      const type = widgetsStore.widgets[typeID][0];
      if (entitiesStore.focus === id) {
        this.blocklyFlyout = !this.blocklyFlyout;
      } else {
        this.blocklyFlyout = true;
        if (type.noPropFlyout) {
          this.propFlyout = false;
        }
        entitiesStore.setFocus(id);
      }
    },
    togglePropFlyout(id: string) {
      const entitiesStore = useEntitiesStore();
      const widgetsStore = useWidgetsStore();

      const typeID = entitiesStore.entitiesData[id].type;
      const type = widgetsStore.widgets[typeID][0];
      if (entitiesStore.focus === id) {
        this.propFlyout = !this.propFlyout;
      } else {
        if (type.noPropFlyout) {
          this.propFlyout = false;
          this.blocklyFlyout = true;
        } else {
          this.propFlyout = true;
        }
        entitiesStore.setFocus(id);
      }
    },
    getCpc(): CpcType {
      const { widgetsCode } = useWidgetsStore();
      const { entitiesData } = useEntitiesStore();
      const arrEntitiesData = [];
      for (let i in entitiesData) {
        arrEntitiesData.push(entitiesData[i]);
      }
      const { screens } = useScreensStore();
      const screenCode: Record<string, string> = {};
      screens.forEach((screen) => {
        screenCode[screen.id] = '';
        let headless = new Blockly.Workspace();
        Blockly.serialization.workspaces.load(screen.blocks, headless);
        const headBlocks = headless.getTopBlocks();
        console.log(headBlocks);
        javascriptGenerator.init(headless);
        headBlocks.forEach((block) => {
          if (block.type.includes('EMIT_')) {
            screenCode[screen.id] += javascriptGenerator.blockToCode(block);
          }
        });
      });
      return {
        workName: this.workName,
        entitiesData: arrEntitiesData,
        screens: screens,
        widgetCode: widgetsCode,
        blockCode: screenCode
      };
    },
    getCpcUrl() {
      let cpcStr = JSON.stringify(this.getCpc());
      let cpcBlob = new Blob([cpcStr], { type: 'application/json' });
      let blobURL = URL.createObjectURL(cpcBlob);
      return blobURL;
    }
  }
});
