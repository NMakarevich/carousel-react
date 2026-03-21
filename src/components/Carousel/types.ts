import type { SlideType } from '../SlideContainer';

export type CarouselProps = {
  orientation: Orientation;
  isInfinite?: boolean;
  slides: SlideType[];
};

export type Orientation = 'horizontal' | 'vertical';
