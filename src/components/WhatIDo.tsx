import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>GENERATIVE AI &amp; LLMs</h3>
              <h4>Building Agentic Workflows &amp; RAG Systems</h4>
              <p>
                Designing and deploying end-to-end Generative AI applications, LLM-powered agents,
                Retrieval-Augmented Generation pipelines, and intelligent automation workflows.
              </p>
              <h5>Skillset &amp; Tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Prompt Engineering</div>
                <div className="what-tags">RAG &amp; Vector Stores</div>
                <div className="what-tags">Agentic Workflows</div>
                <div className="what-tags">LLM Applications</div>
                <div className="what-tags">LangChain / LlamaIndex</div>
                <div className="what-tags">Claude Code &amp; Cursor</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>MACHINE LEARNING &amp; COMPUTER VISION</h3>
              <h4>Deep Learning Models &amp; ML Pipelines</h4>
              <p>
                Building and deploying CNN/RNN architectures, object detection systems, and
                explainable AI with Grad-CAM/SHAP. Adversarial robustness testing with FGSM/PGD.
              </p>
              <h5>Skillset &amp; Tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">TensorFlow &amp; Keras</div>
                <div className="what-tags">OpenCV &amp; Computer Vision</div>
                <div className="what-tags">CNNs / RNNs</div>
                <div className="what-tags">Random Forest</div>
                <div className="what-tags">Grad-CAM &amp; SHAP</div>
                <div className="what-tags">FGSM / PGD Attacks</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 2)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>PROGRAMMING &amp; WEB ENGINEERING</h3>
              <h4>Full-Stack AI Application Development</h4>
              <p>
                Production-ready AI systems using Python, C++, FastAPI, Next.js, and modern
                developer tooling. Strong foundation in DSA, OOP, SQL, and system design.
              </p>
              <h5>Skillset &amp; Tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Python &amp; C++ &amp; C</div>
                <div className="what-tags">FastAPI &amp; Next.js</div>
                <div className="what-tags">Streamlit &amp; WinForms</div>
                <div className="what-tags">SQL &amp; Data Pipelines</div>
                <div className="what-tags">DSA &amp; OOP</div>
                <div className="what-tags">Git &amp; GitHub</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}