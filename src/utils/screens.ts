import { type screenData } from '@/stores/screens';
import { nanoid } from 'nanoid';

export function createScreen(name: string, height = 640, width = 360): screenData {
  return {
    id: 'SCREEN_' + nanoid(),
    height: height,
    width: width,
    name: name,
    blocks: {}
  };
}
