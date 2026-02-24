import { defineStore, storeToRefs } from 'pinia';
import { useWidgetsStore, type widgetsStore } from './widgets';
import { type entitiesStore, type entityData, useEntitiesStore } from './entities';
import { type screensStore, useScreensStore } from './screens';
import type { CpcType } from '@/utils/cpc';
import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';

export interface configStoreType {
  darkmode: boolean;
  themeToken: any;
}

export const useConfigStore = defineStore('config', {
  state: (): configStoreType => {
    return {
      darkmode: false,
      themeToken: {}
    };
  },
  getters: {},
  actions: {}
});
