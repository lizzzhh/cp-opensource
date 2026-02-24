import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Variable_icon from '@/assets/BUILTIN_Variable_icon.png';

const type: widgetType = {
  type: 'BUILTIN_Variable',
  label: '变量',
  icon: BUILTIN_Variable_icon,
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
