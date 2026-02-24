import { widgetClass, type widgetType } from '@/utils/widgets';
import BUILTIN_Button_icon from '@/assets/BUILTIN_Button_icon.png';
import { Button } from 'ant-design-vue';

const type: widgetType = {
  type: 'BUILTIN_Button',
  label: '按钮',
  icon: BUILTIN_Button_icon,
  category: '界面',
  visibleWidget: true,
  global: false,
  emits: [
    {
      key: 'click',
      label: '点击',
      params: []
    }
  ],
  methods: [],
  props: [
    {
      key: 'text',
      label: '按钮文字',
      valueType: 'string',
      defaultValue: '按钮'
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
  }

  render() {
    return <Button onClick={(e) => this.emit('click')}>{this.props.text}</Button>;
  }
}

export { type, widget };
