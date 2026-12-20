import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = cursorRef.current!;
    const media = window.matchMedia("(min-width: 600px) and (any-hover: hover)");
    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    const moveX = gsap.quickTo(cursor, "x", { duration: 0.03 });
    const moveY = gsap.quickTo(cursor, "y", { duration: 0.03 });
    let frame = 0;
    let target: HTMLElement | null = null;
    let hoverTween: gsap.core.Tween | undefined;
    const update = () => {
      frame = 0;
      const dx = mousePos.x - cursorPos.x;
      const dy = mousePos.y - cursorPos.y;
      const settled = Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1;
      cursorPos.x += settled ? dx : dx / 2;
      cursorPos.y += settled ? dy : dy / 2;
      moveX(cursorPos.x);
      moveY(cursorPos.y);
      if (!settled) frame = requestAnimationFrame(update);
    };
    const onMouseMove = (event: MouseEvent) => {
      if (!media.matches) return;
      mousePos.x = event.clientX;
      mousePos.y = event.clientY;
      if (target?.dataset.cursor !== "icons" && !frame) frame = requestAnimationFrame(update);
    };
    const setTarget = (next: EventTarget | null) => {
      if (!media.matches) return;
      const element = next instanceof Element ? next.closest<HTMLElement>("[data-cursor]") : null;
      if (element === target) return;
      target = element;
      const mode = target?.dataset.cursor;
      cursor.classList.toggle("cursor-icons", mode === "icons");
      cursor.classList.toggle("cursor-disable", mode === "disable");
      hoverTween?.kill();
      if (target && mode === "icons") {
        cancelAnimationFrame(frame);
        frame = 0;
        moveX.tween.pause();
        moveY.tween.pause();
        const rect = target.getBoundingClientRect();
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        hoverTween = gsap.to(cursor, { x: rect.left, y: rect.top, duration: 0.1 });
      } else if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };
    const onMouseOver = (event: MouseEvent) => setTarget(event.target);
    const onMouseOut = (event: MouseEvent) => setTarget(event.relatedTarget);
    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    return () => {
      cancelAnimationFrame(frame);
      moveX.tween.kill();
      moveY.tween.kill();
      hoverTween?.kill();
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
