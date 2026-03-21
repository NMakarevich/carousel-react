import type { SlideType } from '@components/Slide';
import type { Orientation } from '@components/Carousel';

export type UseCarouselProps = {
  slidesInit: SlideType[];
  orientation: Orientation;
  isInfinite: boolean;
};
