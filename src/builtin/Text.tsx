import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Text_icon from '@/assets/BUILTIN_Text_icon.png';

const type: widgetType = {
  type: 'BUILTIN_Text',
  label: '文本',
  icon: BUILTIN_Text_icon,
  category: '界面',
  visibleWidget: true,
  global: false,
  emits: [],
  methods: [],
  props: [
    {
      key: 'text',
      label: '文字',
      valueType: 'string',
      defaultValue: '你好！！我是cp'
    }
  ],
  default: {
    width: 200,
    height: 56
  }
};

class widget extends widgetClass {
  constructor() {
    super();
    // setInterval(() => {
    //   this.setProp('text', String(Date.now()));
    // }, 100);
  }

  render() {
    return <div>{this.props.text} </div>;
  }
}

export { type, widget };
