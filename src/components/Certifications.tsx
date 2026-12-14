import { motion } from "motion/react";
import "./styles/Certifications.css";

const certifications = [
  {
    title: "Generative AI Literacy",
    issuer: "SkillGuest",
    date: "Sep 2026",
    icon: "🤖",
    color: "#8b5cf6",
  },
  {
    title: "Deploy, Evaluate and Create AI Systems",
    issuer: "Coursera",
    date: "Jul 2026",
    icon: "☁️",
    color: "#3b82f6",
  },
  {
    title: "Basics of Data Structures and Algorithms",
    issuer: "Simplilearn",
    date: "May 2025",
    icon: "📊",
    color: "#10b981",
  },
  {
    title: "Scrum Fundamentals",
    issuer: "SCRUMstudy",
    date: "Apr 2025",
    icon: "🔄",
    color: "#f59e0b",
  },
];

const Certifications = () => {
  return (
    <div className="certifications-section section-container" id="certifications">
      <div className="certifications-container">
        <h2 className="certifications-title">
          <span>Certifications</span>
        </h2>
        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              className="certification-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              style={{ "--card-color": cert.color } as React.CSSProperties}
            >
              <div className="cert-icon" style={{ background: cert.color }}>
                <span>{cert.icon}</span>
              </div>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              <span className="cert-date">{cert.date}</span>
              <div className="cert-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;