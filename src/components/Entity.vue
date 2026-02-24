<script setup lang="ts">
import { useEntitiesStore } from '@/stores/entities';
import { storeToRefs } from 'pinia';
import { ref, onMounted, watch, onBeforeUnmount } from 'vue';

const entitiesStore = useEntitiesStore();
const { entitiesData, entitiesObjs, focus, playing } = storeToRefs(entitiesStore);
const props = defineProps<{
  entityId: string;
}>();
const target = ref<HTMLElement | null>();

import Moveable from 'moveable';
import { useWidgetsStore } from '@/stores/widgets';

let moveable: Moveable | null = null;

function syncStore() {
  if (target.value) {
    let entityX = entitiesData.value[props.entityId].left;
    let entityY = entitiesData.value[props.entityId].top;
    let entityRotate = entitiesData.value[props.entityId].rotate;
    target.value.style.height = entitiesData.value[props.entityId].height + 'px';
    target.value.style.width = entitiesData.value[props.entityId].width + 'px';
    target.value.style.transform = `translate(${entityX}px,${entityY}px) rotate(${entityRotate}deg)`;
    console.log('[EntityDefault]syncStore. entityXY=', entityX, entityY);
  }
}

function regMovaable() {
  moveable = new Moveable(document.querySelector('[data-screen="screen"]') as HTMLElement, {
    target: target.value,
    container: document.querySelector('[data-screen="screen"]') as HTMLElement,
    draggable: true,
    resizable: true,
    scalable: false,
    rotatable: entitiesStore.entitiesData[props.entityId].rotateAble,
    warpable: false,
    pinchable: true,
    origin: false,
    edge: false,
    throttleDrag: 0,
    throttleResize: 1,
    throttleRotate: 1,
    snappable: true,
    //snapContainer: document.querySelector("[data-screen=\"screen\"]") as HTMLElement,
    //snapCenter: true, // 中心吸附
    //snapHorizontal: true, // 使用水平参考线
    horizontalGuidelines: [100, 400, 700],
    //snapVertical: true, // 使用垂直参考线
    verticalGuidelines: [100, 400, 700],
    //snapElement: true,
    //snapGap: true,
    snapThreshold: 0, // default 5
    //snapDigit: 50,
    //isDisplaySnapDigit: true,
    //snapDistFormat: (distance) => `距离: ${distance}`
    useAccuratePosition: false
  });

  moveable
    .on('drag', (arg) => {
      const { target, transform } = arg;
      target.style.transform = transform;
      console.log('[Entity]onDrag.id,transform=', props.entityId, transform);
    })
    .on('dragEnd', (arg) => {
      if (!arg.isDrag) return;
      entitiesData.value[props.entityId].left = arg.lastEvent.translate[0];
      entitiesData.value[props.entityId].top = arg.lastEvent.translate[1];
      console.log(
        '[Entity]onDragEnd.left,top=',
        entitiesData.value[props.entityId].left,
        entitiesData.value[props.entityId].top
      );
    });

  moveable
    .on('resize', (arg) => {
      const { width, height, target, transform } = arg;
      target.style.width = width + 'px';
      target.style.height = height + 'px';
      target.style.transform = transform;
      console.log(
        '[Entity]onResize.id,width,height,transform=',
        props.entityId,
        width,
        height,
        transform
      );
    })
    .on('resizeEnd', (arg) => {
      if (!arg.isDrag) return;
      const x = arg.lastEvent.drag.translate[0];
      const y = arg.lastEvent.drag.translate[1];
      const width = arg.lastEvent.width;
      const height = arg.lastEvent.height;
      entitiesData.value[props.entityId].left = x;
      entitiesData.value[props.entityId].top = y;
      entitiesData.value[props.entityId].width = width;
      entitiesData.value[props.entityId].height = height;
      console.log('[Entity]onResizeEnd.x,y,width,height=', x, y, width, height);
    });

  moveable
    .on('rotate', ({ transform, target }) => {
      target.style.transform = transform;
      console.log('[Entity]onRotate.id,transform=', props.entityId, transform);
    })
    .on('rotateEnd', (arg) => {
      if (!arg.isDrag) return;
      const rotate = arg.lastEvent.rotate;
      entitiesData.value[props.entityId].rotate = rotate;
      console.log('[Entity]onRotateEnd.id,rotate=', props.entityId, rotate);
    });
  if (focus.value === props.entityId) moveable.getManager().controlBox.style.visibility = 'visible';
  window.addEventListener('resize', (e) => {
    if (moveable) moveable.updateRect();
    console.log('[Entity]WindowResize_MoveableUpdateRect.id=', props.entityId);
  });
}

const widgetsStroe = useWidgetsStore();
onMounted(() => {
  syncStore();
  if (
    !playing.value &&
    !widgetsStroe.widgets[entitiesData.value[props.entityId].type][0].noMovaable
  ) {
    regMovaable();
    watch(focus, (focus) => {
      if (moveable) {
        if (focus === props.entityId) {
          moveable.getManager().controlBox.style.visibility = 'visible';
          console.log('[Entity]UpdateFocus show.id,focus=', props.entityId, focus);
        } else {
          moveable.getManager().controlBox.style.visibility = 'hidden';
          console.log('[Entity]UpdateFocus hidden.id,focus=', props.entityId, focus);
        }
      }
    });
  }
  // 监听控件各种属性
  const _syncStoreCb = () => {
    syncStore();
  };
  watch(() => entitiesData.value[props.entityId].left, _syncStoreCb);
  watch(() => entitiesData.value[props.entityId].top, _syncStoreCb);
  watch(() => entitiesData.value[props.entityId].width, _syncStoreCb);
  watch(() => entitiesData.value[props.entityId].height, _syncStoreCb);
  watch(() => entitiesData.value[props.entityId].rotate, _syncStoreCb);
  console.log(
    '[Entity]onMounted.id,name,type=',
    props.entityId,
    entitiesStore.entitiesData[props.entityId].name,
    entitiesStore.entitiesData[props.entityId].type
  );
});
onBeforeUnmount(() => {
  moveable?.destroy();
  moveable = null;
});
</script>

<template>
  <div
    ref="target"
    :data-entity-id="entityId"
    :style="{
      all: 'initial',
      top: 0,
      left: 0,
      position: 'absolute',
      overflow: entitiesData[entityId].overflow
    }"
    @mousedown="playing ? () => {} : entitiesStore.setFocus(entityId)"
  >
    <component
      :is="entitiesObjs[entityId].render()"
      :style="{ pointerEvents: playing ? 'unset' : 'none' }"
    ></component>
  </div>
</template>

<style scoped></style>
