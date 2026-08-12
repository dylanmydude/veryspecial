"use client";

import { useEffect, useRef } from "react";

const DEFAULT_DIAMETER = 16;
const POSITION_LERP = 0.18;
const ROTATION_LERP = 0.85;
const MAGNETIC_ATTRACTION = 0.12;
const MAX_CURSOR_ATTRACTION = 6;
const STRETCH_START_SPEED = 1.5;
const STRETCH_FULL_SPEED = 16;
const STRETCH_SENSITIVITY = 0.75;
const MAX_STRETCH = 0.62;
const MIN_VERTICAL_SCALE = 0.85;
const MAX_TRAIL_OPACITY = 0.24;
const MAX_TRAIL_SCALE = 1.35;

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

function interpolateAngle(current: number, target: number, amount: number) {
  const difference = ((target - current + 540) % 360) - 180;

  return current + difference * amount;
}

export function CustomCursor() {
  const invertedCursorRef = useRef<HTMLDivElement>(null);
  const projectCursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const invertedCursor = invertedCursorRef.current;
    const projectCursor = projectCursorRef.current;

    if (!invertedCursor || !projectCursor) {
      return;
    }

    const cursorLayers = [invertedCursor, projectCursor];

    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let enabled = false;
    let frameId = 0;
    let initialized = false;
    let interactive = false;
    let pointerX = 0;
    let pointerY = 0;
    let renderedX = 0;
    let renderedY = 0;
    let cursorAttractionX = 0;
    let cursorAttractionY = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let lastPointerTime = 0;
    let velocity = 0;
    let velocityTarget = 0;
    let stretch = 0;
    let angle = 0;
    let pressScale = 1;
    let pressScaleTarget = 1;
    let activeTarget: HTMLElement | null = null;
    let magneticTarget: HTMLElement | null = null;
    let magneticBounds: DOMRect | null = null;
    let magneticLimit = 0;

    const setVisible = (visible: boolean) => {
      for (const cursorLayer of cursorLayers) {
        cursorLayer.dataset.visible = String(visible);
      }
    };

    const setCursorVariant = (variant: "inverted" | "project") => {
      invertedCursor.dataset.active = String(variant === "inverted");
      projectCursor.dataset.active = String(variant === "project");
      invertedCursor.style.mixBlendMode = variant === "project" ? "normal" : "";
    };

    const resetMagneticTarget = () => {
      if (magneticTarget) {
        magneticTarget.style.translate = "";
      }

      magneticTarget = null;
      magneticBounds = null;
      magneticLimit = 0;
      cursorAttractionX = 0;
      cursorAttractionY = 0;
    };

    const refreshMagneticBounds = () => {
      if (magneticTarget) {
        magneticBounds = magneticTarget.getBoundingClientRect();
      }
    };

    const setActiveTarget = (target: HTMLElement | null) => {
      if (target === activeTarget) {
        return;
      }

      resetMagneticTarget();
      activeTarget = target;
      interactive = Boolean(target);
      const variant = target?.dataset.cursorVariant === "project" ? "project" : "inverted";
      setCursorVariant(variant);

      const diameter = target ? Number(target.dataset.cursor) || DEFAULT_DIAMETER : DEFAULT_DIAMETER;

      for (const cursorLayer of cursorLayers) {
        cursorLayer.style.setProperty("--cursor-diameter", `${diameter}px`);
      }

      if (target?.dataset.magnetic) {
        magneticTarget = target;
        magneticLimit = Number(target.dataset.magnetic) || 0;
        refreshMagneticBounds();
      }
    };

    const updateMagneticPosition = () => {
      if (!magneticTarget || !magneticBounds) {
        cursorAttractionX = 0;
        cursorAttractionY = 0;
        return;
      }

      const centreX = magneticBounds.left + magneticBounds.width / 2;
      const centreY = magneticBounds.top + magneticBounds.height / 2;
      const distanceX = pointerX - centreX;
      const distanceY = pointerY - centreY;
      const translateX = clamp(
        distanceX * MAGNETIC_ATTRACTION,
        -magneticLimit,
        magneticLimit,
      );
      const translateY = clamp(
        distanceY * MAGNETIC_ATTRACTION,
        -magneticLimit,
        magneticLimit,
      );

      magneticTarget.style.translate = `${translateX}px ${translateY}px`;
      cursorAttractionX = clamp(
        -distanceX * MAGNETIC_ATTRACTION,
        -MAX_CURSOR_ATTRACTION,
        MAX_CURSOR_ATTRACTION,
      );
      cursorAttractionY = clamp(
        -distanceY * MAGNETIC_ATTRACTION,
        -MAX_CURSOR_ATTRACTION,
        MAX_CURSOR_ATTRACTION,
      );
    };

    const render = () => {
      if (!enabled) {
        return;
      }

      const targetX = pointerX + cursorAttractionX;
      const targetY = pointerY + cursorAttractionY;

      renderedX += (targetX - renderedX) * POSITION_LERP;
      renderedY += (targetY - renderedY) * POSITION_LERP;
      velocity += (velocityTarget - velocity) * 0.22;
      velocityTarget *= 0.78;

      const pointerOffsetX = pointerX - renderedX;
      const pointerOffsetY = pointerY - renderedY;

      if (Math.hypot(pointerOffsetX, pointerOffsetY) > 0.1) {
        const angleTarget = (Math.atan2(pointerOffsetY, pointerOffsetX) * 180) / Math.PI;
        angle = interpolateAngle(angle, angleTarget, ROTATION_LERP);
      }

      const stretchLimit = interactive ? 0.18 : MAX_STRETCH;
      const stretchProgress = Math.pow(
        clamp(
          (velocity - STRETCH_START_SPEED) / (STRETCH_FULL_SPEED - STRETCH_START_SPEED),
          0,
          1,
        ),
        STRETCH_SENSITIVITY,
      );
      const stretchTarget = Math.min(stretchProgress * MAX_STRETCH, stretchLimit);
      stretch += (stretchTarget - stretch) * 0.2;
      pressScale += (pressScaleTarget - pressScale) * 0.25;

      const horizontalScale = (1 + stretch) * pressScale;
      const verticalScale = Math.max(MIN_VERTICAL_SCALE, 1 - stretch * 0.28) * pressScale;
      const trailProgress = clamp(stretch / MAX_STRETCH, 0, 1);
      const trailOpacity = trailProgress * MAX_TRAIL_OPACITY;
      const trailScale = 1 + trailProgress * (MAX_TRAIL_SCALE - 1);

      const cursorTransform = `translate3d(${renderedX}px, ${renderedY}px, 0) translate(-50%, -50%) rotate(${angle}deg) scaleX(${horizontalScale}) scaleY(${verticalScale})`;

      for (const cursorLayer of cursorLayers) {
        cursorLayer.style.transform = cursorTransform;
        cursorLayer.style.setProperty("--cursor-trail-opacity", `${trailOpacity}`);
        cursorLayer.style.setProperty("--cursor-trail-scale", `${trailScale}`);
      }

      frameId = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!enabled || event.pointerType !== "mouse") {
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!initialized) {
        renderedX = pointerX;
        renderedY = pointerY;
        lastPointerX = pointerX;
        lastPointerY = pointerY;
        lastPointerTime = event.timeStamp;
        initialized = true;
      } else {
        const elapsed = Math.max(event.timeStamp - lastPointerTime, 8);
        const movementX = pointerX - lastPointerX;
        const movementY = pointerY - lastPointerY;
        const normalizedVelocity = Math.hypot(movementX, movementY) * (16.67 / elapsed);

        velocityTarget = Math.min(normalizedVelocity, 48);

        lastPointerX = pointerX;
        lastPointerY = pointerY;
        lastPointerTime = event.timeStamp;
      }

      updateMagneticPosition();
      setVisible(true);
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (!enabled || !(event.target instanceof Element)) {
        return;
      }

      const target = event.target.closest<HTMLElement>("[data-cursor]");
      const previousTarget =
        event.relatedTarget instanceof Element
          ? event.relatedTarget.closest<HTMLElement>("[data-cursor]")
          : null;

      if (target !== previousTarget) {
        setActiveTarget(target);
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!enabled || !(event.target instanceof Element)) {
        return;
      }

      const departingTarget = event.target.closest<HTMLElement>("[data-cursor]");

      if (departingTarget !== activeTarget) {
        return;
      }

      const nextTarget =
        event.relatedTarget instanceof Element
          ? event.relatedTarget.closest<HTMLElement>("[data-cursor]")
          : null;

      if (nextTarget !== activeTarget) {
        setActiveTarget(nextTarget);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (enabled && event.pointerType === "mouse" && event.button === 0) {
        pressScaleTarget = 0.88;
      }
    };

    const handlePointerUp = () => {
      pressScaleTarget = 1;
    };

    const hideCursor = () => {
      setVisible(false);
      pressScaleTarget = 1;
      setActiveTarget(null);
    };

    const handleWindowOut = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        hideCursor();
      }
    };

    const disable = () => {
      enabled = false;
      initialized = false;
      interactive = false;
      pressScale = 1;
      pressScaleTarget = 1;
      velocity = 0;
      velocityTarget = 0;
      window.cancelAnimationFrame(frameId);
      setVisible(false);
      setActiveTarget(null);
      setCursorVariant("inverted");

      for (const cursorLayer of cursorLayers) {
        cursorLayer.style.setProperty("--cursor-diameter", `${DEFAULT_DIAMETER}px`);
        cursorLayer.style.setProperty("--cursor-trail-opacity", "0");
        cursorLayer.style.setProperty("--cursor-trail-scale", "1");
        cursorLayer.style.transform = "translate3d(-100px, -100px, 0)";
      }
    };

    const syncAvailability = () => {
      const shouldEnable = finePointerQuery.matches && !reducedMotionQuery.matches;

      if (shouldEnable && !enabled) {
        enabled = true;
        frameId = window.requestAnimationFrame(render);
      } else if (!shouldEnable && enabled) {
        disable();
      }
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("pointercancel", handlePointerUp, { passive: true });
    window.addEventListener("mouseout", handleWindowOut);
    window.addEventListener("blur", hideCursor);
    window.addEventListener("scroll", refreshMagneticBounds, { passive: true });
    window.addEventListener("resize", refreshMagneticBounds);
    finePointerQuery.addEventListener("change", syncAvailability);
    reducedMotionQuery.addEventListener("change", syncAvailability);

    syncAvailability();

    return () => {
      disable();
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("mouseout", handleWindowOut);
      window.removeEventListener("blur", hideCursor);
      window.removeEventListener("scroll", refreshMagneticBounds);
      window.removeEventListener("resize", refreshMagneticBounds);
      finePointerQuery.removeEventListener("change", syncAvailability);
      reducedMotionQuery.removeEventListener("change", syncAvailability);
    };
  }, []);

  return (
    <>
      <div
        ref={invertedCursorRef}
        className="custom-cursor custom-cursor--inverted"
        data-active="true"
        data-visible="false"
        aria-hidden="true"
      />
      <div
        ref={projectCursorRef}
        className="custom-cursor custom-cursor--project"
        data-active="false"
        data-visible="false"
        aria-hidden="true"
      />
    </>
  );
}
