export type SliderControlsType = {
  slidesNumber: number;
  changeSlide: (index: number) => void;
  indicatorIndex: number;
  orientation: 'horizontal' | 'vertical';
  isInfinite?: boolean;
};
