import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          <span>Experience</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineer Intern</h4>
                <h5>CodeAlpha — Remote</h5>
              </div>
              <h3>Aug 2026 – Sep 2026</h3>
            </div>
            <p>
              Built Generative AI utilities, language translation tools, conversational FAQ interfaces,
              and interactive AI dashboards.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Artificial Intelligence Intern</h4>
                <h5>DecodeLabs — Remote</h5>
              </div>
              <h3>Jul 2026 – Aug 2026</h3>
            </div>
            <p>
              Developed rule-based AI systems and intelligent workflow prototypes; optimized API
              data-handling pipelines.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI/ML Engineering Intern</h4>
                <h5>DeveloperHub Corporation — Karachi</h5>
              </div>
              <h3>May 2026 – Jun 2026</h3>
            </div>
            <p>
              Applied AI and machine learning engineering skills on internship tasks and team projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Computer Science Teacher</h4>
                <h5>The Spirit School — Karachi</h5>
              </div>
              <h3>Jul 2023 – Feb 2024</h3>
            </div>
            <p>
              Used interactive teaching methods to improve student understanding of programming concepts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
