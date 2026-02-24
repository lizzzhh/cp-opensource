import * as Blockly from 'blockly';
import type { ComponentStyle } from 'blockly/core/theme';
import { theme } from 'ant-design-vue';
import type { GlobalToken } from 'ant-design-vue/es/theme';

export function boxyTheme(token: any) {
  // const theme = Blockly.Theme.defineTheme('bocchi', {
  //     base: Blockly.Themes.Zelos,
  //     name: "bocchi",
  //     startHats: true
  // });
  const theme = Blockly.Theme.defineTheme('boxy', {
    base: Blockly.Themes.Zelos,
    componentStyles: { workspaceBackgroundColour: token.value.colorBgContainer },
    name: 'boxy'
  });

  return theme;
}
export function boxyRenderer() {
  class CustomConstantsProvider extends Blockly.zelos.ConstantProvider {
    constructor() {
      super();

      this.NOTCH_WIDTH = 0;
      this.NOTCH_HEIGHT = 8;

      this.CORNER_RADIUS = 4;

      this.FIELD_TEXT_FONTSIZE = 13;
      this.FIELD_TEXT_FONTWEIGHT = '500';

      this.TOP_ROW_MIN_HEIGHT = 2;
      this.BOTTOM_ROW_MIN_HEIGHT = 2;

      this.SELECTED_GLOW_COLOUR = '#4062f6';
      this.REPLACEMENT_GLOW_COLOUR = '#4062f6';
    }

    /**
     * @override
     */
    makeNotch() {
      const width = 0;
      const height = 0;

      /**
       * Since previous and next connections share the same shape
       * you can define a function to generate the path for both.
       */
      function makeMainPath(dir: any) {
        return Blockly.utils.svgPaths.line([
          Blockly.utils.svgPaths.point(0, height),
          Blockly.utils.svgPaths.point(dir * width, 0),
          Blockly.utils.svgPaths.point(0, -height)
        ]);
      }

      const pathLeft = makeMainPath(1);
      const pathRight = makeMainPath(-1);

      return {
        type: 0,
        width: width,
        height: height + this.NOTCH_HEIGHT,
        pathLeft: pathLeft,
        pathRight: pathRight
      };
    }
  }

  class CustomRenderer extends Blockly.zelos.Renderer {
    constructor(name: any) {
      super(name);
    }

    makeConstants_() {
      return new CustomConstantsProvider();
    }
  }

  Blockly.blockRendering.register('boxy', CustomRenderer);
}
