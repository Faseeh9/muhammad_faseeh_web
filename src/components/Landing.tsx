import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              MUHAMMAD
              <br />
              <span>FASEEH</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>AI/ML Engineer |</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Generative AI</div>
              <div className="landing-h2-2">LLMs & AI Workflows</div>
            </h2>
            <h2>
              <div className="landing-h2-info">RAG &amp; Agents</div>
              <div className="landing-h2-info-1">ML Pipelines</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
