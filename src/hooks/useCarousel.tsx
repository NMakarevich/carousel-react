import { useCallback, useEffect, useMemo, useState } from 'react';
import type { UseCarouselProps } from './types.ts';

export const useCarousel = ({ slidesInit, orientation, isInfinite }: UseCarouselProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [allowTransition, setAllowTransition] = useState(true);
  const [indicatorIndex, setIndicatorIndex] = useState(currentSlide);

  const slides = useMemo(() => {
    return isInfinite
      ? [slidesInit[slidesInit.length - 1], ...slidesInit, slidesInit[0]]
      : slidesInit;
  }, [isInfinite, slidesInit]);

  const changeSlide = useCallback((index: number) => {
    setCurrentSlide(index);
    setIndicatorIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    if (!allowTransition) return;
    if (currentSlide + 1 < slides.length) {
      setCurrentSlide(currentSlide + 1);
      if (isInfinite) {
        const newIndicatorIndex = indicatorIndex + 1 === slides.length - 2 ? 0 : indicatorIndex + 1;
        setIndicatorIndex(newIndicatorIndex);
      } else {
        setIndicatorIndex(indicatorIndex + 1);
      }
      setAllowTransition(false);
    } else return;
  }, [allowTransition, currentSlide, indicatorIndex, isInfinite, slides.length]);

  const prevSlide = useCallback(() => {
    if (!allowTransition) return;
    if (currentSlide >= 0 && isInfinite) {
      const newIndicatorIndex = indicatorIndex - 1 === -1 ? slides.length - 3 : indicatorIndex - 1;
      setIndicatorIndex(newIndicatorIndex);
      setCurrentSlide(currentSlide - 1);
      setAllowTransition(false);
    } else if (currentSlide > 0) {
      setIndicatorIndex(indicatorIndex - 1);
      setCurrentSlide(currentSlide - 1);
      setAllowTransition(false);
    }
  }, [allowTransition, currentSlide, indicatorIndex, isInfinite, slides.length]);

  const finishTransition = useCallback(() => {
    if (isInfinite) {
      if (currentSlide === -1) {
        setCurrentSlide(slides.length - 3);
      } else if (currentSlide === slides.length - 2) {
        setCurrentSlide(0);
      }
    }
    setAllowTransition(true);
  }, [currentSlide, isInfinite, slides.length]);

  useEffect(() => {
    document.addEventListener('transitionend', finishTransition);

    return () => {
      document.removeEventListener('transitionend', finishTransition);
    };
  }, [finishTransition]);

  const keyupEventHandler = useCallback(
    (event: KeyboardEvent) => {
      event.preventDefault();
      const isNextKey = event.key === 'ArrowDown' || event.key === 'ArrowRight';
      const isPrevKey = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
      if (isNextKey) {
        nextSlide();
      } else if (isPrevKey) {
        prevSlide();
      }
    },
    [nextSlide, prevSlide],
  );

  const wheelEventHandler = useCallback(
    (event: WheelEvent) => {
      if (!allowTransition) return;
      event.preventDefault();
      const delta = orientation === 'vertical' ? event.deltaY : event.deltaX;
      if (delta > 15) {
        nextSlide();
      } else if (delta < -15) {
        prevSlide();
      }
    },
    [allowTransition, nextSlide, orientation, prevSlide],
  );

  const touchEventHandler = useCallback(
    (event: TouchEvent) => {
      if (!allowTransition) return;
      event.preventDefault();
      const start = event.changedTouches[0];
      document.addEventListener(
        'touchend',
        (e: TouchEvent) => {
          event.preventDefault();
          const end = e.changedTouches[0];
          const delta =
            orientation === 'vertical' ? start.clientY - end.clientY : start.clientX - end.clientX;
          const isClick = Math.abs(delta) < 5 || Math.abs(delta) < 5;
          if (isClick) {
            const newEvent = new MouseEvent('click', {
              bubbles: true,
              cancelable: true,
              detail: 0,
              screenX: end.screenX,
              screenY: end.screenY,
              clientX: end.clientX,
              clientY: end.clientY,
              ctrlKey: event.ctrlKey,
              altKey: event.altKey,
              shiftKey: event.shiftKey,
              metaKey: event.metaKey,
              button: 0,
              relatedTarget: null,
            });
            event.target!.dispatchEvent(newEvent);
            return;
          }
          if (Math.abs(delta) < 20) return;
          if (delta < 0) {
            prevSlide();
          } else if (delta > 0) {
            nextSlide();
          }
        },
        { once: true },
      );
    },
    [allowTransition, nextSlide, orientation, prevSlide],
  );

  useEffect(() => {
    document.addEventListener('keyup', keyupEventHandler);
    document.addEventListener('wheel', wheelEventHandler, { passive: false });
    document.addEventListener('touchstart', touchEventHandler, { passive: false });
    return () => {
      document.removeEventListener('keyup', keyupEventHandler);
      document.removeEventListener('wheel', wheelEventHandler);
      document.removeEventListener('touchstart', touchEventHandler);
    };
  }, [keyupEventHandler, touchEventHandler, wheelEventHandler]);

  return {
    currentSlide,
    slides,
    indicatorIndex,
    changeSlide,
  } as const;
};
