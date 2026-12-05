"use client";

import { useEffect, useRef } from "react";

export default function ContactFlower() {
  const flowerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const flower = flowerRef.current;
    const section = flower?.closest<HTMLElement>(".contact-section");

    if (!flower || !section) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const applyPosition = () => {
      frame = 0;
      flower.style.setProperty("--flower-x", `${x}px`);
      flower.style.setProperty("--flower-y", `${y}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const bounds = section.getBoundingClientRect();
      x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 84;
      y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 56;

      if (!frame) frame = window.requestAnimationFrame(applyPosition);
    };

    const resetPosition = () => {
      x = 0;
      y = 0;
      if (frame) window.cancelAnimationFrame(frame);
      applyPosition();
    };

    section.addEventListener("pointermove", handlePointerMove);
    section.addEventListener("pointerleave", resetPosition);

    return () => {
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", resetPosition);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span className="contact-circle" aria-hidden="true" ref={flowerRef}>
      <svg className="contact-flower" viewBox="0 0 240 240" focusable="false">
        <g fill="#f28388">
          <circle cx="120" cy="55" r="50" />
          <circle cx="181" cy="99" r="50" />
          <circle cx="158" cy="173" r="50" />
          <circle cx="82" cy="173" r="50" />
          <circle cx="59" cy="99" r="50" />
        </g>
        <circle cx="120" cy="120" r="38" fill="#900303" />
      </svg>
    </span>
  );
}
