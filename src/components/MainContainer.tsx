import { lazy, PropsWithChildren, Suspense, useEffect, useRef, useState } from "react";
import About from "./About";
import Career from "./Career";
import Certifications from "./Certifications";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Education from "./Education";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText from "./utils/splitText";
import { DottedGlowBackground } from "./ui/dotted-glow-background";

const TechStack = lazy(() => import("./TechStack"));

const TechStackSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasApproached, setHasApproached] = useState(false);
  const [isNearby, setIsNearby] = useState(false);

  useEffect(() => {
    const margin = { rootMargin: "600px 0px", scrollMargin: "600px 0px" };
    const observer = new IntersectionObserver(([entry]) => {
      setIsNearby(entry.isIntersecting);
      if (entry.isIntersecting) setHasApproached(true);
    }, margin);
    observer.observe(sectionRef.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack" ref={sectionRef}>
      <h2> My Techstack</h2>
      {hasApproached && (
        <Suspense>
          <TechStack isActive={isNearby} />
        </Suspense>
      )}
    </div>
  );
};

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1025px)");
    const updateLayout = () => setIsDesktopView(desktop.matches);
    desktop.addEventListener("change", updateLayout);
    updateLayout();
    return () => desktop.removeEventListener("change", updateLayout);
  }, []);

  useEffect(() => {
    let width = window.innerWidth;
    let resizeTimer: number;
    const resizeHandler = () => {
      if (width === window.innerWidth) return;
      width = window.innerWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(setSplitText, 150);
    };
    setSplitText();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  return (
    <div className="container-main">
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      >
        <DottedGlowBackground
          gap={16}
          radius={1.5}
          color="rgba(94, 234, 212, 0.25)"
          glowColor="rgba(94, 234, 212, 0.9)"
          opacity={0.7}
          backgroundOpacity={0}
          speedMin={0.4}
          speedMax={1.3}
          speedScale={1}
        />
      </div>
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper" style={{ position: "relative", zIndex: 1 }}>
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Education />
            <Work />
            <Certifications />
            {isDesktopView && <TechStackSection />}
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
