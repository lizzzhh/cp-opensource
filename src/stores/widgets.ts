import { defineStore } from 'pinia';
import { widgetClass } from '@/utils/widgets';
import { type widgetType } from '@/utils/widgets';
import builtinWidgets from '@/builtin';
import { useEntitiesStore } from '@/stores/entities';
import { javascriptGenerator } from 'blockly/javascript';
import * as Blockly from 'blockly';
import { useScreensStore } from '@/stores/screens';

export interface widgetsStore {
  widgets: Record<string, [widgetType, typeof widgetClass]>;
  widgetsCode: Record<string, string>;
}

export interface widgetsTypeSortedByCategoryType {
  builtin: Record<string, widgetType[]>;
  other: Record<string, widgetType[]>;
}

export const useWidgetsStore = defineStore('widgets', {
  state: (): widgetsStore => {
    return {
      widgets: {},
      widgetsCode: {}
    };
  },
  getters: {
    widgetsTypeSortedByCategory: (state): widgetsTypeSortedByCategoryType => {
      const builtinWidgets: widgetType[] = [];
      const otherWidgets: widgetType[] = [];
      const res: widgetsTypeSortedByCategoryType = {
        builtin: {},
        other: {}
      };
      for (const i in state.widgets) {
        const widget = state.widgets[i];
        const widgetType = widget[0];
        if (widgetType.staticWidget) continue;
        if (widgetType.type.startsWith('BUILTIN_')) {
          builtinWidgets.push(widgetType);
        } else {
          otherWidgets.push(widgetType);
        }
      }
      builtinWidgets.forEach((widget) => {
        const category = widget.category || '默认分组';
        if (!res.builtin[category]) res.builtin[category] = [];
        res.builtin[category].push(widget);
      });
      otherWidgets.forEach((widget) => {
        const category = widget.category || '默认分组';
        if (!res.other[category]) res.other[category] = [];
        res.other[category].push(widget);
      });
      return res;
    }
  },
  actions: {
    regBuiltinWidgets() {
      builtinWidgets.forEach(([widgetType, widgetClass]) => {
        const widgetStore = useWidgetsStore();
        widgetStore.regWidget(widgetType, widgetClass);
      });
    },
    addScreenStaticWidget(screenId: string) {
      for (let i in this.widgets) {
        let widgetType = this.widgets[i][0];
        if (!widgetType.global && widgetType.staticWidget) {
          const entitiesStore = useEntitiesStore();
          entitiesStore.addEntity(widgetType.type, 0, 0, screenId);
        }
      }
    },
    regWidget(type: widgetType, widgetClass1: typeof widgetClass) {
      this.widgets[type.type] = [type, widgetClass1];
      if (type.staticWidget && type.global) {
        const entitiesStore = useEntitiesStore();
        entitiesStore.addEntity(type.type, 0, 0, 'ALL_SCREEN');
      } else if (type.staticWidget) {
        const entitiesStore = useEntitiesStore();
        const screenStore = useScreensStore();
        entitiesStore.addEntity(type.type, 0, 0, screenStore.nowScreen);
      }

      let [blocklyJsonDef, blocklyFnMap] = widgetClass1.prototype._getBlocklyBlockDef(type);
      blocklyJsonDef.map((jsonBlock: any) => {
        Blockly.Blocks[jsonBlock.type] = {
          init: function () {
            this.jsonInit(jsonBlock);
          },
          onchange: function (e: any) {
            if (
              this.type.startsWith('CODE_PARAM_BLOCK_') &&
              this.data &&
              JSON.parse(this.data)['_param_id']
            ) {
              let isInItMethod = false;
              let nBlock = this.getSurroundParent();
              while (nBlock) {
                if (nBlock.id === JSON.parse(this.data)['_param_id']) isInItMethod = true;
                nBlock = nBlock.getSurroundParent();
              }
              console.log(isInItMethod, this);
              if (!isInItMethod && this.colour_ !== '#9399a4') {
                this.data = {
                  _param_id: JSON.parse(this.data)['_param_id'],
                  colour_: this.colour_
                };
                this.data = JSON.stringify(this.data);
                this.colour_ = '#9399a4';
              } else if (isInItMethod) {
                this.colour_ = JSON.parse(this.data)['colour_'];
              }
              this.setColour(this.colour_);
            }
            console.log(this);
          }
          // toJson: function() {
          //     const data = this.data; // 获取当前块的私有数据
          //     const json = Blockly.Blocks[jsonBlock.type].toJson.call(this);
          //     json['data'] = data; // 将私有数据添加到JSON对象中
          //     console.log(json);
          //     return json;
          // },
          // fromJson: function(json) {
          //     Blockly.Blocks[jsonBlock.type].fromJson.call(this, json);
          //     if (json['data']) {
          //         this.data = json['data']; // 从JSON对象中恢复私有数据
          //     }
          //     console.log('s',json);
          // },
          // copy: function() {
          //     const copy = Blockly.Blocks[jsonBlock.type].call(this);
          //     copy.data = this.data; // 复制data到新的块
          //     console.log(this);
          //     return copy;
          // },
        };
      });

      for (let i in blocklyFnMap) {
        javascriptGenerator.forBlock[blocklyFnMap[i].type] = blocklyFnMap[i].fn;
      }
      const entitiesStore = useEntitiesStore();
      let entities = entitiesStore.entitiesData;
      // 动态名称插件
      console.log(Blockly);
      if (Blockly.Extensions.isRegistered(`dynamic_dropdown_widgetID_${type.type}_extension`))
        Blockly.Extensions.unregister(`dynamic_dropdown_widgetID_${type.type}_extension`);
      Blockly.Extensions.register(`dynamic_dropdown_widgetID_${type.type}_extension`, function () {
        // @ts-ignore
        this.getInput('WIDGET_ID_dummy').appendField(
          new Blockly.FieldDropdown(
            // @ts-ignore
            function () {
              let options = [];
              for (let i in entities) {
                if (entities[i].type === type.type) options.push([entities[i].name, i]);
              }
              return options;
            }
          ),
          'WIDGET_ID'
        );
      });
    }
  }
});
