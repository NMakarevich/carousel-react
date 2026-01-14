import { type ReactElement, useCallback, useRef } from 'react';
import type { SliderType } from './types.ts';
import { SlideContainer } from '../SlideContainer';
import { CarouselControls } from '../CarouselControls';
import './Carousel.scss';
import { useCarousel } from '../../hooks/useCarousel.tsx';
import { slides as slidesInit } from '../../slides.ts';

export const Carousel = (props: SliderType): ReactElement => {
  const { orientation, isInfinite } = props;

  const slider = useRef<HTMLDivElement>(null);

  const { currentSlide, setCurrentSlide, indicatorIndex, setIndicatorIndex, slides } = useCarousel({
    slidesInit,
    carouselRef: slider,
    orientation,
    isInfinite: !!isInfinite,
  });

  const isCurrentSlide = useCallback(
    (index: number) => {
      if (isInfinite) {
        return currentSlide + 1 === index;
      } else return currentSlide === index;
    },
    [currentSlide, isInfinite],
  );

  return (
    <div className={`slider ${orientation}`}>
      <div className="slider-container">
        <div
          className="slider-inner"
          ref={slider}
          style={{ width: orientation === 'horizontal' ? `${100 * slides.length}vw` : '100vw' }}
        >
          {slides.map((slide, index) => (
            <SlideContainer isCurrent={isCurrentSlide(index)} key={index}>
              {JSON.stringify(slide)}
            </SlideContainer>
          ))}
        </div>
        <CarouselControls
          slidesNumber={slides.length}
          indicatorIndex={indicatorIndex}
          setIndicatorIndex={setIndicatorIndex}
          setCurrentSlide={setCurrentSlide}
          orientation={orientation}
          isInfinite={isInfinite}
        />
      </div>
    </div>
  );
};
