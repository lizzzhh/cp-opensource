import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Operation_icon from '@/assets/BUILTIN_Operation_icon.png';

const type: widgetType = {
  type: 'BUILTIN_Operation',
  label: '计算',
  icon: BUILTIN_Operation_icon,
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
type.methods.push({
  key: 'math',
  label: '',
  params: [
    {
      key: 'v1',
      label: '',
      valueType: 'number',
      defaultValue: 1
    },
    {
      key: 'mode',
      label: '',
      valueType: 'string',
      dropdown: [['+', '+']]
    },
    {
      key: 'v2',
      label: '',
      valueType: 'number',
      defaultValue: 1
    }
  ],
  valueType: 'number',
  noWidgetNameSelect: true,
  tipBefore: '\u200E',
  tipAfter: '\u200E'
});
type.methods.push({
  key: 'toString',
  label: '到字符串',
  params: [
    {
      key: 'v',
      label: '',
      valueType: 'number',
      defaultValue: 1
    }
  ],
  valueType: 'string',
  noWidgetNameSelect: true,
  tipBefore: '\u200E',
  tipAfter: '\u200E'
});
type.methods.push({
  key: 'toNumber',
  label: '到数字',
  params: [
    {
      key: 'v',
      label: '',
      valueType: 'string',
      defaultValue: '1'
    }
  ],
  valueType: 'number',
  noWidgetNameSelect: true,
  tipBefore: '\u200E',
  tipAfter: '\u200E'
});

class widget extends widgetClass {
  constructor() {
    super();
  }

  math(v1: number, mode: string, v2: number) {
    switch (mode) {
      case '+':
        return v1 + v2;
    }
    return NaN;
  }

  toString(v1: number) {
    return v1.toString();
  }

  toNumber(v1: string) {
    return Number(v1);
  }

  render() {
    return <></>;
  }
}

export { type, widget };
