import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Event_icon from '@/assets/BUILTIN_Event_icon.png';

const type: widgetType = {
  type: 'BUILTIN_Event',
  label: '事件',
  icon: BUILTIN_Event_icon,
  category: '界面',
  visibleWidget: false,
  global: true,
  emits: [],
  methods: [],
  props: [],
  staticWidget: true,
  noMovaable: true,
  noPropFlyout: true,
  common: true
};

type.emits.push({
  key: 'onScreenOpen',
  label: '打开屏幕',
  params: []
});
class widget extends widgetClass {
  constructor() {
    super();
  }

  render() {
    return <></>;
  }
}

export { type, widget };
