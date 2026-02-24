import type { screenData } from '@/stores/screens';
import type { entityData } from '@/stores/entities';

export interface CpcType {
  workName: string;
  blockCode: Record<string, string>;
  screens: screenData[];
  widgetCode: Record<string, string>;
  entitiesData: entityData[];
}
