import type { SlideType } from '../SlideContainer';

export type SliderType = {
  orientation: 'horizontal' | 'vertical';
  isInfinite?: boolean;
  slides: SlideType[];
};
