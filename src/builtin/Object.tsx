import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Object_icon from '@/assets/BUILTIN_Object_icon.png';

const type: widgetType = {
  type: 'BUILTIN_Object',
  label: '对象',
  icon: BUILTIN_Object_icon,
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
