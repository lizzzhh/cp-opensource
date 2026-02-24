import { type as TextType, widget as TextWidget } from './Text';
import { type as ButtonType, widget as ButtonWidget } from './Button';

import { type as ScreenType, widget as ScreenWidget } from './Screen';

import { type as ControlType, widget as ControlWidget } from './Control';
import { type as EventType, widget as EventWidget } from './Event';
import { type as FeatureType, widget as FeatureWidget } from './Feature';
import { type as ListType, widget as ListWidget } from './List';
import { type as ObjectType, widget as ObjectWidget } from './Object';
import { type as VariableType, widget as VariableWidget } from './Variable';
import { type as FunctionType, widget as FunctionWidget } from './Function';
import { type as OperationType, widget as OperationWidget } from './Operation';

import { widgetClass, type widgetType } from '@/utils/widgets';

const builtinWidgets: [widgetType, typeof widgetClass][] = [
  [EventType, EventWidget],
  [ControlType, ControlWidget],
  [OperationType, OperationWidget],
  [FeatureType, FeatureWidget],
  [ObjectType, ObjectWidget],
  [ListType, ListWidget],
  [VariableType, VariableWidget],
  [FunctionType, FunctionWidget],
  [TextType, TextWidget],
  [ButtonType, ButtonWidget],
  [ScreenType, ScreenWidget]
];

console.log('[BuiltinWidgets]all builtin:', builtinWidgets);
export default builtinWidgets;
