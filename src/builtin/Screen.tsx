import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Screen_icon from '@/assets/BUILTIN_Screen_icon.png';
import { useEntitiesStore } from '@/stores/entities';
import { storeToRefs } from 'pinia';
import { useScreensStore } from '@/stores/screens';
import { string } from 'blockly/core/utils';

const type: widgetType = {
  type: 'BUILTIN_Screen',
  label: '屏幕',
  icon: BUILTIN_Screen_icon,
  category: '',
  visibleWidget: true,
  global: false,
  emits: [],
  methods: [],
  props: [],
  staticWidget: true,
  noMovaable: true
};

class widget extends widgetClass {
  constructor() {
    super();
  }

  _afterEntityInit() {
    if (this._id && this._screen[0]) {
      const entitiesStore = useEntitiesStore();
      const { entitiesData } = storeToRefs(entitiesStore);
      const screenStore = useScreensStore();
      const nowScreen = screenStore.screens.find((i) => i.id == this._screen[0]);
      if (nowScreen) {
        entitiesData.value[this._id].name = nowScreen.name;
      }
    }
  }

  _onNameChange(name: string) {
    if (this._screen[0]) {
      const screenStore = useScreensStore();
      const nowScreen = screenStore.screens.find((i) => i.id == this._screen[0]);
      if (nowScreen) nowScreen.name = name;
    }
  }

  render() {
    return <div></div>;
  }
}

export { type, widget };
