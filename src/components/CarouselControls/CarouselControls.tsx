import { type ReactElement, useMemo } from 'react';
import type { SliderControlsType } from './types.ts';
import styles from './CarouselControls.module.scss';

export const CarouselControls = (props: SliderControlsType): ReactElement => {
  const {
    slidesNumber,
    setCurrentSlide,
    indicatorIndex,
    setIndicatorIndex,
    orientation,
    isInfinite,
  } = props;
  const slideIndicators = useMemo(() => {
    return isInfinite ? new Array(slidesNumber - 2).fill(null) : new Array(slidesNumber).fill(null);
  }, [isInfinite, slidesNumber]);

  return (
    <>
      <ul className={`${styles.indicators} ${styles[orientation]}`}>
        {slideIndicators.map((_i, index) => (
          <li
            className={`${styles.indicator} ${indicatorIndex === index ? styles.current : ''}`}
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              setIndicatorIndex(index);
            }}
          ></li>
        ))}
      </ul>
    </>
  );
};
