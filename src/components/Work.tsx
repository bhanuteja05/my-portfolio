import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";

const projects = [
  {
    title: "SentinelX SOC Lab",
    category: "Enterprise SOC Detection & Incident Response",
    tools: "Python, FastAPI, Wazuh SIEM, PostgreSQL 17, React, Docker, Sigma/YARA",
    image: "/images/sentinelx.svg",
    link: "https://github.com/bhanuteja05/sentinelx-soc",
  },
  {
    title: "ChainSentinel Web3 Lab",
    category: "Solidity Smart Contract Security & Auditing",
    tools: "Solidity, Foundry, Python Static Analyzer, SARIF, EVM Exploit PoCs",
    image: "/images/chainsentinel.svg",
    link: "https://github.com/bhanuteja05/ChainSentinel-Web3-Security-Lab",
  },
  {
    title: "FinNova GRC Suite",
    category: "ISO 27001, NIST CSF 2.0, DPDP & GRC-as-Code",
    tools: "ISO 27001:2022, NIST CSF 2.0, India DPDP Act, CERT-In, AWS IAM, Python",
    image: "/images/finnova.svg",
    link: "https://github.com/bhanuteja05/FinNova-GRC-Compliance-Suite",
  },
  {
    title: "ReconForge",
    category: "Attack Surface Discovery & SARIF Reporting",
    tools: "Python, Nmap, Subfinder, Amass, Nuclei, FFUF, HTTPX, SARIF 2.1.0",
    image: "/images/reconforge.svg",
    link: "https://github.com/bhanuteja05/ReconForge",
  },
  {
    title: "PhishGuard AI",
    category: "ML & Heuristic Phishing Detection API",
    tools: "Python, FastAPI, scikit-learn, Punycode/Entropy Heuristics, SQLite",
    image: "/images/phishguard.svg",
    link: "https://github.com/bhanuteja05/PhishGuard-AI-Phishing-Detection-System",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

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
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>

        <div className="carousel-wrapper">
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
                          <span className="tools-label">Tech Stack</span>
                          <p>{project.tools}</p>
                        </div>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-view-link"
                          data-cursor="disable"
                        >
                          View Project <MdArrowOutward />
                        </a>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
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
