import { defineStore } from 'pinia';
import { createScreen } from '@/utils/screens';
import { useEntitiesStore } from './entities';
import { useWidgetsStore } from '@/stores/widgets';

export interface screenData {
  id: string;
  height: number;
  width: number;
  name: string;
  blocks: any;
}

export interface screensStore {
  nowScreen: string;
  screens: screenData[];
}

export const useScreensStore = defineStore('screens', {
  state: (): screensStore => {
    let screens: screensStore['screens'] = [];
    screens.push(createScreen('屏幕1'));
    return { screens, nowScreen: screens[0].id };
  },
  getters: {
    nowScreenData: (state): screenData | undefined => {
      return state.screens.find((i) => i.id === state.nowScreen);
    }
  },
  actions: {
    newScreen(name: string) {
      let screen = createScreen(name);
      this.screens.push(screen);
      console.log(this);
      const entitiesStore = useEntitiesStore();
      const widgetsStore = useWidgetsStore();
      widgetsStore.addScreenStaticWidget(screen.id);
      entitiesStore.setFocus('ENTITY_BUILTIN_Screen_' + screen.id);
      this.nowScreen = screen.id;
    },
    addEntity(type: string, posX: number, posY: number) {
      const entitiesStore = useEntitiesStore();
      entitiesStore.addEntity(type, posX, posY, this.nowScreen);
    }
  }
});
