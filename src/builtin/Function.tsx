import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Function_icon from '@/assets/BUILTIN_Function_icon.png';

const type: widgetType = {
  type: 'BUILTIN_Function',
  label: '函数',
  icon: BUILTIN_Function_icon,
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
