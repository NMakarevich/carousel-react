import { type RefObject, useCallback, useEffect, useMemo, useState } from 'react';
import type { SlideType } from '../components/SlideContainer';

export const useCarousel = ({
  slidesInit,
  carouselRef,
  orientation,
  isInfinite,
}: {
  slidesInit: SlideType[];
  carouselRef: RefObject<HTMLDivElement | null>;
  orientation: 'horizontal' | 'vertical';
  isInfinite: boolean;
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [allowTransition, setAllowTransition] = useState(true);
  const [indicatorIndex, setIndicatorIndex] = useState(currentSlide);

  const slides = useMemo(() => {
    if (isInfinite) {
      return [slidesInit[slidesInit.length - 1], ...slidesInit, slidesInit[0]];
    } else return slidesInit;
  }, [isInfinite, slidesInit]);

  const startTransition = useCallback(() => {
    if (carouselRef.current) {
      carouselRef.current.classList.add('transition');
      if (orientation === 'vertical') {
        carouselRef.current.style.top = `${-100 * (isInfinite ? currentSlide + 1 : currentSlide)}dvh`;
      } else if (orientation === 'horizontal') {
        carouselRef.current.style.left = `${-100 * (isInfinite ? currentSlide + 1 : currentSlide)}vw`;
      }
    }
  }, [currentSlide, isInfinite, orientation, carouselRef]);

  const finishTransition = useCallback(() => {
    if (carouselRef.current) {
      if (isInfinite) {
        if (currentSlide === -1) {
          carouselRef.current.classList.remove('transition');
          if (orientation === 'vertical') {
            carouselRef.current.style.top = `${-100 * (slides.length - 2)}dvh`;
          } else if (orientation === 'horizontal') {
            carouselRef.current.style.left = `${-100 * (slides.length - 2)}vw`;
          }
          setCurrentSlide(slides.length - 3);
        } else if (currentSlide === slides.length - 2) {
          carouselRef.current.classList.remove('transition');
          if (orientation === 'vertical') {
            carouselRef.current.style.top = `-100dvh`;
          } else if (orientation === 'horizontal') {
            carouselRef.current.style.left = `-100vw`;
          }
          setCurrentSlide(0);
        }
      } else {
        carouselRef.current.classList.remove('transition');
      }
      setAllowTransition(true);
    }
  }, [currentSlide, isInfinite, orientation, carouselRef, slides.length]);

  useEffect(() => {
    if (carouselRef.current) {
      if (isInfinite) {
        if (orientation === 'horizontal') {
          carouselRef.current.style.left = `${-100 * (currentSlide + 1)}vw`;
        } else if (orientation === 'vertical') {
          carouselRef.current.style.top = `${-100 * (currentSlide + 1)}dvh`;
        }
      }
    }
  }, [currentSlide, isInfinite, orientation, carouselRef]);

  useEffect(() => {
    startTransition();
  }, [startTransition]);

  useEffect(() => {
    document.addEventListener('transitionend', finishTransition);

    return () => {
      document.removeEventListener('transitionend', finishTransition);
    };
  }, [finishTransition]);

  const nextSlide = useCallback(() => {
    if (!allowTransition) return;
    if (currentSlide + 1 < slides.length) {
      setCurrentSlide(currentSlide + 1);
      if (isInfinite) {
        setIndicatorIndex(indicatorIndex + 1 === slides.length - 2 ? 0 : indicatorIndex + 1);
      } else {
        setIndicatorIndex(indicatorIndex + 1);
      }
      setAllowTransition(false);
    } else return;
  }, [allowTransition, currentSlide, indicatorIndex, isInfinite, slides.length]);

  const prevSlide = useCallback(() => {
    if (!allowTransition) return;
    if (currentSlide >= 0 && isInfinite) {
      setIndicatorIndex(indicatorIndex - 1 === -1 ? slides.length - 3 : indicatorIndex - 1);
      setCurrentSlide(currentSlide - 1);
      setAllowTransition(false);
    } else if (currentSlide > 0) {
      setIndicatorIndex(indicatorIndex - 1);
      setCurrentSlide(currentSlide - 1);
      setAllowTransition(false);
    }
  }, [allowTransition, currentSlide, indicatorIndex, isInfinite, slides.length]);

  const keyupEventHandler = useCallback(
    (event: KeyboardEvent) => {
      event.preventDefault();
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        nextSlide();
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        prevSlide();
      }
    },
    [nextSlide, prevSlide],
  );

  const wheelEventHandler = useCallback(
    (event: WheelEvent) => {
      event.preventDefault();
      if (!allowTransition) return;
      if (orientation === 'vertical') {
        if (event.deltaY > 15) {
          nextSlide();
        }
        if (event.deltaY < -15) {
          prevSlide();
        }
      } else if (orientation === 'horizontal') {
        if (event.deltaX > 15) {
          nextSlide();
        }
        if (event.deltaX < -15) {
          prevSlide();
        }
      }
    },
    [allowTransition, nextSlide, orientation, prevSlide],
  );

  const touchEventHandler = useCallback(
    (event: TouchEvent) => {
      event.preventDefault();
      if (!allowTransition) return;
      const start = event.changedTouches[0];
      document.addEventListener(
        'touchend',
        (e: TouchEvent) => {
          event.preventDefault();
          const end = e.changedTouches[0];
          if (
            Math.abs(start.clientY - end.clientY) < 5 ||
            Math.abs(start.clientX - end.clientX) < 5
          ) {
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
          }
          if (orientation === 'vertical') {
            if (Math.abs(start.clientY - end.clientY) < 20) return;
            if (start.clientY < end.clientY) {
              prevSlide();
            }
            if (start.clientY > end.clientY) {
              nextSlide();
            }
          } else if (orientation === 'horizontal') {
            if (Math.abs(start.clientX - end.clientX) < 20) return;
            if (start.clientX < end.clientX) {
              prevSlide();
            }
            if (start.clientX > end.clientX) {
              nextSlide();
            }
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
    setCurrentSlide,
    slides,
    indicatorIndex,
    setIndicatorIndex,
  } as const;
};
