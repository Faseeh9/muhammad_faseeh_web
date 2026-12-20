import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement;

    const cleanup = Array.from(social.querySelectorAll("span"), (elem) => {
      const link = elem.querySelector("a")!;
      let mouseX = 0;
      let mouseY = 0;
      let currentX = 0;
      let currentY = 0;
      let frame = 0;

      const updatePosition = () => {
        const dx = mouseX - currentX;
        const dy = mouseY - currentY;
        const settled = Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1;
        currentX += settled ? dx : dx * 0.1;
        currentY += settled ? dy : dy * 0.1;
        link.style.setProperty("--siX", `${currentX}px`);
        link.style.setProperty("--siY", `${currentY}px`);
        frame = settled ? 0 : requestAnimationFrame(updatePosition);
      };

      const moveTo = (nextX: number, nextY: number) => {
        if (nextX === mouseX && nextY === mouseY) return;
        mouseX = nextX;
        mouseY = nextY;
        if (!frame) frame = requestAnimationFrame(updatePosition);
      };
      const onMouseMove = (event: MouseEvent) => {
        const rect = elem.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const within = x < 40 && x > 10 && y < 40 && y > 5;
        moveTo(within ? x - rect.width / 2 : 0, within ? y - rect.height / 2 : 0);
      };
      const onMouseLeave = () => moveTo(0, 0);

      elem.addEventListener("mousemove", onMouseMove, { passive: true });
      elem.addEventListener("mouseleave", onMouseLeave);
      return () => {
        cancelAnimationFrame(frame);
        elem.removeEventListener("mousemove", onMouseMove);
        elem.removeEventListener("mouseleave", onMouseLeave);
      };
    });
    return () => cleanup.forEach((remove) => remove());
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/Faseeh9"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/muhammad-faseeh-19796028a/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href="/Muhammad_Faseeh_Resume_ATS.pdf"
        target="_blank"
        rel="noreferrer"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
