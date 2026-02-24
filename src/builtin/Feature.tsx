import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Feature_icon from '@/assets/BUILTIN_Feature_icon.png';

const type: widgetType = {
  type: 'BUILTIN_Feature',
  label: '功能',
  icon: BUILTIN_Feature_icon,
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
