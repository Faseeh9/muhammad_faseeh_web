import { motion } from "motion/react";
import "./styles/Education.css";

const education = [
  {
    degree: "BS Artificial Intelligence",
    institution: "Muhammad Ali Jinnah University (MAJU), Karachi",
    period: "Feb 2024 – Present",
    focus: "Machine Learning, Deep Learning, Computer Vision, Generative AI, AI Applications",
    icon: "🎓",
    color: "#8b5cf6",
  },
  {
    degree: "Intermediate in Computer Science",
    institution: "Jamia Millia Govt. Boys College, Karachi",
    period: "Mar 2022 – Oct 2023",
    focus: "Pre-university CS foundation, Programming fundamentals, Mathematics",
    icon: "📚",
    color: "#3b82f6",
  },
  {
    degree: "Matriculation in Computer Science",
    institution: "NJW Grammar School, Karachi",
    period: "Jan 2008 – Jun 2021",
    focus: "Early exposure to Computer Science, Programming concepts, Logic building",
    icon: "🏫",
    color: "#10b981",
  },
];

const Education = () => {
  return (
    <div className="education-section section-container" id="education">
      <div className="education-container">
        <h2 className="education-title">
          <span>Education</span>
        </h2>
        <div className="education-timeline">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              className="education-card"
              initial={{ opacity: 0, x: -50, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              style={{ "--card-color": edu.color } as React.CSSProperties}
            >
              <div className="education-dot" />
              <div className="education-content">
                <div className="education-header">
                  <div className="education-icon" style={{ background: edu.color }}>
                    <span>{edu.icon}</span>
                  </div>
                  <div className="education-info">
                    <h3 className="education-degree">{edu.degree}</h3>
                    <p className="education-institution">{edu.institution}</p>
                    <span className="education-period">{edu.period}</span>
                  </div>
                </div>
                <div className="education-focus">
                  <p>{edu.focus}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;