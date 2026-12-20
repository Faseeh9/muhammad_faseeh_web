import { useState, useCallback, useEffect, useRef } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "CyberShield-AI",
    category: "Multimodal Explainable Threat Detection Framework",
    tools: "Streamlit, MobileNetV2, Random Forest, Grad-CAM, SHAP, FGSM, PGD",
    image: "/images/cybershield-ai.webp",
    size: [1919, 909],
    link: "https://github.com/Faseeh9/CyberShield-AI",
  },
  {
    title: "visual-ocr-recognition",
    category: "Visual OCR Recognition System",
    tools: "Python, OpenCV, Tesseract, Computer Vision, Deep Learning",
    image: "/images/visual-ocr.webp",
    size: [1885, 917],
    link: "https://github.com/Faseeh9/visual-ocr-recognition",
  },
  {
    title: "MusicGenerationAI",
    category: "AI-Powered Music Generation",
    tools: "Python, TensorFlow, Keras, LSTM, MIDI Processing, Generative AI",
    image: "/images/musicgeneration-ai.webp",
    size: [2790, 1472],
    link: "https://github.com/Faseeh9/CodeAlpha_MusicGenerationAI",
  },
  {
    title: "LInguaAI",
    category: "Language AI & NLP Tool",
    tools: "JavaScript, NLP, Language Processing, AI-Powered Text Analysis",
    image: "/images/lingua-ai.webp",
    size: [1919, 964],
    link: "https://github.com/Faseeh9/CodeAlpha_LInguaAI",
  },
  {
    title: "AI-Recommender",
    category: "Intelligent Recommendation System",
    tools: "Python, Collaborative Filtering, Content-Based Filtering, Scikit-learn, Pandas",
    image: "/images/ai-recommender.webp",
    size: [1902, 1079],
    link: "https://github.com/Faseeh9/AI-Recommender",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [loadImages, setLoadImages] = useState(false);
  const section = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const margin = { rootMargin: "1000px 0px", scrollMargin: "1000px 0px" };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLoadImages(true);
      observer.disconnect();
    }, margin);
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work" ref={section}>
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools &amp; Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={loadImages ? project.image : undefined}
                        width={project.size[0]}
                        height={project.size[1]}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
