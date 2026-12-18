"use client";

import { animate } from "motion/react";
import React, { useLayoutEffect, useRef } from "react";

interface LandingLoaderProps {
  handleLoadingApp: () => void;
}

const LandingLoader: React.FC<LandingLoaderProps> = ({ handleLoadingApp }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;

    if (!svg) return;

    const paths = svg.querySelectorAll<SVGPathElement>("path");
    const outerCircle = svg.querySelector<SVGCircleElement>(".outer-circle");
    const themeStyles = getComputedStyle(svg);
    const foregroundColor = themeStyles.getPropertyValue("--fg").trim();
    const accentColor = themeStyles.getPropertyValue("--accent").trim();

    const animations: Array<{ stop: () => void }> = [];

    const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

    const easeInOutQuad = (t: number) =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    // Sequential Path Writing
    paths.forEach((path, index) => {
      const length = path.getTotalLength();

      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.stroke = foregroundColor;

      const controls = animate(length, 0, {
        duration: 0.2,
        delay: index * 0.2,
        ease: easeInOutSine,
        onUpdate: (value) => {
          path.style.strokeDashoffset = `${value}`;
        },
      });

      animations.push(controls);

      const strokeAnimation = animate(foregroundColor, accentColor, {
        duration: 0.2,
        delay: index * 0.2,
        ease: easeInOutSine,
        onUpdate: (value) => {
          path.style.stroke = value;
        },
      });

      animations.push(strokeAnimation);
    });

    // Circular Progress Animation (Outer Circle)
    if (outerCircle) {
      outerCircle.style.strokeDasharray = "0";
      outerCircle.style.strokeDashoffset = "565";
      outerCircle.style.stroke = "#ffffff";

      const dasharrayAnimation = animate(0, 565, {
        duration: 1.5,
        ease: easeInOutSine,
        onUpdate: (value) => {
          outerCircle.style.strokeDasharray = `${value}`;
        },
      });

      const dashoffsetAnimation = animate(565, 0, {
        duration: 1.5,
        ease: easeInOutSine,
        onUpdate: (value) => {
          outerCircle.style.strokeDashoffset = `${value}`;
        },
        onComplete: handleLoadingApp,
      });

      animations.push(dasharrayAnimation, dashoffsetAnimation);

      const circleStrokeAnimation = animate(0, 1, {
        duration: 1.5,
        ease: easeInOutSine,
        onUpdate: (value) => {
          const start = [255, 255, 255];
          const end = [218, 218, 218];

          const color = start.map((v, i) =>
            Math.round(v + (end[i] - v) * value),
          );

          outerCircle.style.stroke = `rgb(${color.join(",")})`;
        },
      });

      animations.push(circleStrokeAnimation);
    }

    // Rotation Animation for the entire SVG
    // Original animation remains commented out.
    // anime({
    //   targets: ".logo-animation-demo",
    //   rotate: [0, 360],
    //   easing: "easeInOutCubic",
    //   duration: 1000,
    //   loop: true,
    // });

    // Pulsating Scale Effect for SVG
    const scaleAnimation = animate(1, 1.1, {
      duration: 1,
      ease: easeInOutQuad,
      repeat: Infinity,
      repeatType: "reverse",
      onUpdate: (value) => {
        if (svg) {
          svg.style.transform = `scale(${value})`;
        }
      },
    });

    animations.push(scaleAnimation);

    return () => {
      animations.forEach((animation) => animation.stop());
    };
  }, [handleLoadingApp]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        // background: "#f4f4f4",
      }}
    >
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        className="logo-animation-demo"
        viewBox="0 0 200 200"
        style={{ width: "50px" /* height: "100px" */ }}
      >
        {/* Outer Circle */}
        <circle
          className="outer-circle"
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="#eaeaea"
          strokeWidth="3"
          strokeDasharray="565"
          strokeDashoffset="565"
          strokeLinecap="round"
        />

        {/* Inner Paths */}
        <g>
          <path
            fill="none"
            stroke="#000000"
            strokeLinecap="round"
            paintOrder="fill stroke markers"
            d="M 40 120 Q 200 120 30 0"
            strokeMiterlimit={10}
            strokeWidth={7}
          />
          <path
            fill="none"
            stroke="#000000"
            strokeLinecap="round"
            paintOrder="fill stroke markers"
            d="M 40 100 L 40 120"
            strokeMiterlimit={10}
            strokeWidth={7}
          />
          <path
            fill="none"
            stroke="#000000"
            strokeLinecap="round"
            paintOrder="fill stroke markers"
            d="M 130 30 Q -25 10 155 160"
            strokeMiterlimit={10}
            strokeWidth={7}
          />
          <path
            fill="none"
            stroke="#000000"
            strokeLinecap="round"
            paintOrder="fill stroke markers"
            d="M 130 30 L 130 50"
            strokeMiterlimit={10}
            strokeWidth={7}
          />
        </g>
      </svg>
    </div>
  );
};

export default LandingLoader;
