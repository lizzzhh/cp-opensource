import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_List_icon from '@/assets/BUILTIN_List_icon.png';

const type: widgetType = {
  type: 'BUILTIN_List',
  label: '列表',
  icon: BUILTIN_List_icon,
  category: '',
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

class widget extends widgetClass {
  constructor() {
    super();
  }

  render() {
    return <></>;
  }
}

export { type, widget };
