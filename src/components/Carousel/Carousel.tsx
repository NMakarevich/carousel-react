import { type JSX, memo, useCallback, useEffect, useMemo, useRef } from 'react';
import type { CarouselProps } from './types.ts';
import { Slide } from '../Slide';

import styles from './Carousel.module.scss';
import { useCarousel } from '@hooks/useCarousel.tsx';
import { CarouselControls } from '@components/CarouselControls';

const CarouselComponent = (props: CarouselProps): JSX.Element => {
  const { orientation, isInfinite } = props;

  const slider = useRef<HTMLDivElement>(null);

  const { currentSlide, slides, changeSlide, indicatorIndex } = useCarousel({
    slidesInit: props.slides,
    orientation,
    isInfinite: !!isInfinite,
  });

  const innerStyle = useMemo(
    () => ({
      width: orientation === 'horizontal' ? `${100 * slides.length}vw` : '100vw',
    }),
    [orientation, slides.length],
  );

  useEffect(() => {
    if (slider.current) {
      if (isInfinite) {
        const unit = orientation === 'vertical' ? 'dvh' : 'vw';
        const shifting = `${-100 * (currentSlide + 1)}${unit}`;
        if (orientation === 'horizontal') {
          slider.current.style.left = shifting;
        } else if (orientation === 'vertical') {
          slider.current.style.top = shifting;
        }
      }
    }
  }, [currentSlide, isInfinite, orientation, slider]);

  const startTransition = useCallback(() => {
    if (slider.current) {
      slider.current.classList.add(styles.transition);
      const unit = orientation === 'vertical' ? 'dvh' : 'vw';
      const index = isInfinite ? currentSlide + 1 : currentSlide;
      const initShifting = `${-100 * index}${unit}`;
      if (orientation === 'vertical') {
        slider.current.style.top = initShifting;
      } else if (orientation === 'horizontal') {
        slider.current.style.left = initShifting;
      }
    }
  }, [currentSlide, isInfinite, orientation, slider]);

  const finishTransition = useCallback(() => {
    if (slider.current) {
      slider.current.classList.remove(styles.transition);
      if (isInfinite) {
        if (currentSlide === -1) {
          const index = slides.length - 2;
          const unit = orientation === 'vertical' ? 'dvh' : 'vw';
          const shifting = `${-100 * index}${unit}`;
          if (orientation === 'vertical') {
            slider.current.style.top = shifting;
          } else if (orientation === 'horizontal') {
            slider.current.style.left = shifting;
          }
        } else if (currentSlide === slides.length - 2) {
          if (orientation === 'vertical') {
            slider.current.style.top = `-100dvh`;
          } else if (orientation === 'horizontal') {
            slider.current.style.left = `-100vw`;
          }
        }
      }
    }
  }, [currentSlide, isInfinite, orientation, slider, slides.length]);

  useEffect(() => {
    startTransition();
  }, [startTransition]);

  useEffect(() => {
    document.addEventListener('transitionend', finishTransition);

    return () => {
      document.removeEventListener('transitionend', finishTransition);
    };
  }, [finishTransition]);

  return (
    <div className={`${styles.carousel} ${styles[orientation]}`}>
      <div className={styles['carousel-container']}>
        <div className={styles['carousel-inner']} ref={slider} style={innerStyle}>
          {slides.map((slide) => (
            <Slide slide={slide} key={slide.id} />
          ))}
        </div>
        <CarouselControls
          changeSlide={changeSlide}
          indicatorIndex={indicatorIndex}
          slidesNumber={slides.length}
          orientation={orientation}
          isInfinite={isInfinite}
        />
      </div>
    </div>
  );
};

const Carousel = memo(CarouselComponent, (prevProps, nextProps) => {
  return (
    prevProps.orientation === nextProps.orientation &&
    prevProps.isInfinite === nextProps.isInfinite &&
    prevProps.slides.length === nextProps.slides.length
  );
});

export default Carousel;
