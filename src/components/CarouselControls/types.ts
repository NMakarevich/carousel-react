export type SliderControlsType = {
  slidesNumber: number;
  setCurrentSlide: (index: number) => void;
  indicatorIndex: number;
  setIndicatorIndex: (index: number) => void;
  orientation: 'horizontal' | 'vertical';
  isInfinite?: boolean;
};
