"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";

const TRANSITION_DURATION = 420;
const MOUSE_MOVEMENT_THRESHOLD = 24;
const TOUCH_SWIPE_THRESHOLD = 48;

const slides = [
  {
    src: "/work/dylan-luke/hero.webp",
    alt: "Dylan Luke Photography homepage with layered architectural photographs and large Dylan Luke lettering",
    width: 1548,
    height: 928,
  },
  {
    src: "/work/dylan-luke/info.webp",
    alt: "Dylan Luke Photography about page with an oversized DL monogram and studio introduction",
    width: 1548,
    height: 927,
  },
  {
    src: "/work/dylan-luke/portfolio.webp",
    alt: "Dylan Luke Photography portfolio showing abstract and architectural photography side by side",
    width: 1548,
    height: 928,
  },
] as const;

export function ProjectCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentIndexRef = useRef(0);
  const previousMouseXRef = useRef<number | null>(null);
  const mouseDirectionRef = useRef<-1 | 0 | 1>(0);
  const mouseTravelRef = useRef(0);
  const transitionLockUntilRef = useRef(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchCurrentXRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);

  const goToSlide = useCallback((nextIndex: number) => {
    const boundedIndex = Math.min(Math.max(nextIndex, 0), slides.length - 1);

    if (boundedIndex === currentIndexRef.current) {
      return false;
    }

    currentIndexRef.current = boundedIndex;
    setCurrentIndex(boundedIndex);
    return true;
  }, []);

  const moveBy = useCallback((direction: -1 | 1) => {
    const now = window.performance.now();

    if (now < transitionLockUntilRef.current) {
      return false;
    }

    const didChange = goToSlide(currentIndexRef.current + direction);

    if (didChange) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      transitionLockUntilRef.current = now + (reducedMotion ? 0 : TRANSITION_DURATION);
    }

    return didChange;
  }, [goToSlide]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse") {
      if (touchStartXRef.current !== null) {
        touchCurrentXRef.current = event.clientX;
      }

      return;
    }

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const previousX = previousMouseXRef.current;
    previousMouseXRef.current = event.clientX;

    if (previousX === null || window.performance.now() < transitionLockUntilRef.current) {
      mouseDirectionRef.current = 0;
      mouseTravelRef.current = 0;
      return;
    }

    const movementX = event.clientX - previousX;

    if (Math.abs(movementX) < 0.5) {
      return;
    }

    const direction: -1 | 1 = movementX > 0 ? 1 : -1;

    if (direction !== mouseDirectionRef.current) {
      mouseDirectionRef.current = direction;
      mouseTravelRef.current = movementX;
    } else {
      mouseTravelRef.current += movementX;
    }

    if (Math.abs(mouseTravelRef.current) >= MOUSE_MOVEMENT_THRESHOLD) {
      mouseTravelRef.current = 0;
      moveBy(direction);
    }
  };

  const resetMouseTracking = () => {
    previousMouseXRef.current = null;
    mouseDirectionRef.current = 0;
    mouseTravelRef.current = 0;
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "mouse" || !event.isPrimary) {
      return;
    }

    touchStartXRef.current = event.clientX;
    touchCurrentXRef.current = event.clientX;
    suppressClickRef.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const finishTouchGesture = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    const startX = touchStartXRef.current;
    const currentX = touchCurrentXRef.current;

    touchStartXRef.current = null;
    touchCurrentXRef.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (startX === null || currentX === null) {
      return;
    }

    const distance = currentX - startX;

    if (Math.abs(distance) < TOUCH_SWIPE_THRESHOLD) {
      return;
    }

    suppressClickRef.current = true;
    moveBy(distance < 0 ? 1 : -1);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveBy(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveBy(1);
    }
  };

  return (
    <figure
      className="project-feature__media project-carousel"
      data-cursor="60"
      data-cursor-variant="project"
    >
      <a
        className="project-feature__media-link"
        href="https://dylanluke.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View the Dylan Luke Photography project. Image ${currentIndex + 1} of ${slides.length}; use left and right arrow keys to browse.`}
        onClick={(event) => {
          if (suppressClickRef.current) {
            event.preventDefault();
            suppressClickRef.current = false;
          }
        }}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            previousMouseXRef.current = event.clientX;
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={finishTouchGesture}
        onPointerCancel={() => {
          touchStartXRef.current = null;
          touchCurrentXRef.current = null;
          suppressClickRef.current = false;
        }}
        onPointerLeave={resetMouseTracking}
      >
        <span
          className="project-carousel__track"
          id="dylan-luke-carousel-track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <span
              className="project-carousel__slide"
              aria-hidden={index !== currentIndex}
              key={slide.src}
            >
              <Image
                className="project-feature__image"
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) 60vw, (max-width: 1495px) 62vw, 920px"
              />
            </span>
          ))}
        </span>
      </a>
    </figure>
  );
}
