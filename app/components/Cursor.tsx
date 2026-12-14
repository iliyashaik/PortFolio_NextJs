"use client";

import { useEffect, useRef } from "react";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let frameId = 0;

    const animate = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;

      cursor.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      frameId = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      cursor.classList.add("cursor-follower--visible");
    };

    const onPointerLeave = () => {
      cursor.classList.remove("cursor-follower--visible");
    };

    const setInteractive = (event: PointerEvent) => {
      const targetElement = event.target;
      if (!(targetElement instanceof Element)) return;

      cursor.classList.toggle(
        "cursor-follower--interactive",
        targetElement.closest("a, button, input, textarea, select, [role='button'], [data-cursor='interactive']") !== null,
      );
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointermove", setInteractive);
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointermove", setInteractive);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return <div ref={cursorRef} className="cursor-follower" aria-hidden="true" />;
};

export default Cursor;
