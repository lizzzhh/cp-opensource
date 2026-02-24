import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Control_icon from '@/assets/BUILTIN_Control_icon.png';

const type: widgetType = {
  type: 'BUILTIN_Control',
  label: '控制',
  icon: BUILTIN_Control_icon,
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
  key: 'for_circulate',
  label: '循环',
  params: [
    {
      key: 'begin',
      label: '从',
      valueType: 'number',
      defaultValue: 0
    },
    {
      key: 'end',
      label: '到',
      valueType: 'number',
      defaultValue: 100
    },
    {
      key: 'step',
      label: ', 间隔',
      valueType: 'number',
      defaultValue: 1
    },
    {
      key: 'code',
      label: ' ',
      valueType: 'code',
      codeParams: [
        {
          key: 'i',
          label: '循环变量',
          valueType: 'number'
        }
      ]
    }
  ],
  noWidgetNameSelect: true
});
type.methods.push({
  key: 'break_circulate',
  label: '跳出循环',
  params: [],
  noWidgetNameSelect: true,
  noNs: true
});
type.methods.push({
  key: 'wait_ms',
  label: '等待',
  params: [
    {
      key: 'ms',
      label: '毫秒数',
      valueType: 'number',
      defaultValue: 100
    }
  ],
  noWidgetNameSelect: true
});
class widget extends widgetClass {
  constructor() {
    super();
  }
  async wait_ms(ms: number) {
    const sleep = (delay: number) => new Promise((resolve) => setTimeout(resolve, delay));
    await sleep(ms);
  }

  async for_circulate(begin: number, end: number, step: number, code: (i: number) => void) {
    function sleep(ms: number) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    for (let i = begin; i < end; i += step) {
      await sleep(10);
      try {
        await code(i);
      } catch (e: any) {
        if (e.message === 'BREAK_CIRCULATE') break;
        else throw e;
      }
    }
  }

  break_circulate() {
    throw Error('BREAK_CIRCULATE');
  }
  render() {
    return <></>;
  }
}

export { type, widget };
