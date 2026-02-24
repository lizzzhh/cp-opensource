import type { entityData } from '@/stores/entities';
import type { Ref } from 'vue';
import { getBlocklyBlockDef } from '@/utils/blocks';
import getBlocklyFlyoutDef from '@/utils/flyout';
import {
  preprocessEmits,
  preprocessEmitsFn,
  preprocessProps,
  preprocessPropsFn
} from '@/utils/preprocess';
import { useEntitiesStore } from '@/stores/entities';
import { useWidgetsStore } from '@/stores/widgets';
import { storeToRefs } from 'pinia';

export interface widgetType {
  type: string;
  label: string;
  icon: string;
  visibleWidget: boolean;
  category?: string;
  default?: {
    width?: number;
    height?: number;
  };
  color?: string;
  emits: widgetEmit[];
  methods: widgetMethod[];
  props: widgetProp[];
  noPropFlyout?: boolean;
  staticWidget?: boolean;
  noMovaable?: boolean;
  global: boolean;
  common?: boolean;
  noPreprocess?: boolean;
}

export interface widgetProp {
  key: string;
  label: string;
  valueType: 'string' | 'number';
  defaultValue: string | number;
  // 不生成Block
  noBlock?: boolean;
}

export interface widgetMethod {
  // 将会执行widget实例中与key同名的函数
  key: string;
  // 显示名称
  label: string;
  // 返回类型 code 就是普通的类型 没有的默认 code
  valueType?: 'string' | 'code' | 'number';
  // 参数列表
  params: methodParam[];
  // 不显示控件选择
  noWidgetNameSelect?: boolean;
  // 是否可以连接前一个段 true 不可以
  noPs?: boolean;
  // 是否可以连接后一个段 true 不可以
  noNs?: boolean;
  // 颜色，默认#ffbb55
  color?: string;
  // 调用。。。 字符串替换
  tipBefore?: string;
  // 。。。执行 字符串替换
  tipAfter?: string;
}

export interface methodParam {
  key: string;
  label: string;
  // code 类型就是加载一个代码段
  valueType: 'string' | 'code' | 'number';
  // 键：名称
  dropdown?: [string, string | number][];
  // code 的label要不要换行 默认换行
  codeNotBreakLine?: boolean;
  // code 无效
  defaultValue?: string | number;
  // code 类型有效，就是给代码段的参数
  codeParams?: codeParamType[];
}

export interface codeParamType {
  key: string;
  label: string;
  valueType: 'string' | 'number';
}

// 一种widgetMethod的语法糖
export interface widgetEmit {
  key: string;
  label: string;
  params: emitParam[];
}

export interface emitParam {
  key: string;
  label: string;
  valueType: 'string' | 'number';
}

export interface execProp extends Record<string, any> {
  WIDGET_ID: string;
  METHOD: string;
}

export class widgetClass {
  private _widgetType: null | widgetType;
  private _setProp: null | ((key: string, value: any) => void);
  public props: Record<string, any>;
  public _id: string | null;
  public _screen: string[];
  public __emits: Record<string, ((...arg: any[]) => any)[]>;

  [key: string]: any;

  constructor() {
    console.log('Widget Parent Class');
    this._widgetType = null;
    this._setProp = null;
    this._id = null;
    this._screen = [];
    this.__emits = {};
    this.props = {};
  }

  render() {
    return <div>没有设置渲染函数</div>;
  }

  _onNameChange(name: string) {}

  _afterEntityInit() {}

  _saveWidgetType(wt: widgetType) {
    this._widgetType = wt;
  }

  _saveSetProp(setProp: (key: string, value: any) => void) {
    this._setProp = setProp;
  }

  _parseProps(props: Record<string, any>) {
    this.props = props;
  }

  setProp(key: string, value: any) {
    if (this._setProp) {
      this._setProp(key, value);
    } else {
      console.error('[widget]no setProp.', 'key=', key, 'value=', value);
    }
  }

  _getDefaultProps() {
    if (this._widgetType) {
      let dProps: Record<string, any> = {};
      this._widgetType.props.forEach((prop) => {
        dProps[prop.key] = prop.defaultValue;
      });
      return dProps;
    }
    return {};
  }

  _getBlocklyBlockDef(_widgetType: widgetType) {
    return getBlocklyBlockDef(this._preprocessed_widgetType(_widgetType));
  }

  _getBlocklyFlyoutDef(widgetType: widgetType, key: string) {
    return getBlocklyFlyoutDef(this._preprocessed_widgetType(widgetType), key);
  }

  _preprocessed_widgetType(oldWidgetType: widgetType) {
    if (oldWidgetType.noPreprocess) return oldWidgetType;
    const widgetType = oldWidgetType;
    widgetType.methods.unshift(...preprocessProps(oldWidgetType));
    widgetType.methods.unshift(...preprocessEmits(oldWidgetType));
    let preprocessPropsFns = preprocessPropsFn(oldWidgetType);
    for (let key in preprocessPropsFns) {
      this[key] = preprocessPropsFns[key];
    }
    let preprocessEmitsFns = preprocessEmitsFn(oldWidgetType);
    for (let key in preprocessEmitsFns) {
      this[key] = preprocessEmitsFns[key];
    }
    widgetType.noPreprocess = true;
    return widgetType;
  }

  async _callMethod(
    execProp: execProp,
    entityData: entityData,
    widgetType: widgetType
  ): Promise<any> {
    //if (!this._widgetType) return;
    if (!execProp.NONAME) this._parseProps(entityData.props);
    let methodType = this._preprocessed_widgetType(widgetType).methods.find(
      (e) => e.key === execProp.METHOD
    );
    let methodFn = this[execProp.METHOD as keyof typeof this];
    if (!methodType) {
      console.error(
        '[Widget]CallMethod error!(NoMethod) execProp,entityData=',
        execProp,
        entityData
      );
      //logger.error('Widget', 'NoMethod', props);
      return;
    }
    let arrayArg: any[] = [];
    methodType.params.map((param) => {
      arrayArg.push(execProp[param.key]);
    });
    if (typeof methodFn === 'function') {
      let returnValue = await methodFn.apply(this, arrayArg);
      console.log('[Widget]CallMethod.execProp,returnValue=', execProp, returnValue);
      //logger.primary('Widget', 'MethodReturnValue', returnValue);
      return returnValue;
    } else {
      console.error(
        '[Widget]CallMethod error!(NoMethodFn) execProp,entityData=',
        execProp,
        entityData
      );
      //logger.error('Widget', 'NoMethodFn', props);
    }
    return undefined;
  }

  async emit(emitKey: string, ...arg: any[]) {
    if (this.__emits[emitKey]) {
      this.__emits[emitKey].map(async (fn: (...arg: any[]) => Promise<any>) => {
        await fn.apply(this, arg);
      });
    }
  }
}
