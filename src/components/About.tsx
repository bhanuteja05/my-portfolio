import { useEffect, useRef } from "react";
import "./styles/About.css";

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("about-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-section" id="about" ref={sectionRef}>
      <div className="about-content-wrapper">
        <div className="about-me">
          <h3 className="title">About Me</h3>
          <p className="para">
            Cybersecurity-focused B.Tech CSE undergraduate at Lovely Professional
            University (2023–2027) specializing in SOC operations, AppSec/VAPT,
            AWS cloud security, GRC compliance (ISO 27001, NIST CSF 2.0, DPDP Act),
            and Solidity smart contract security. Certified in CompTIA CySA+,
            PenTest+, Security+, Network+, AWS Solutions Architect – Associate,
            and Quick Heal DFIR, and ranked in the Top 1% globally on TryHackMe.
            Passionate about shipping tested security platforms in Python, FastAPI,
            PostgreSQL, React, Docker, and Solidity.
          </p>
        </div>
        <div className="profile-image-wrapper">
          <div className="profile-image-glow"></div>
          <div className="profile-image-border">
            <img
              src="/images/profile.png"
              alt="Bhanu Teja - Cybersecurity Professional"
              className="profile-image"
              loading="lazy"
            />
          </div>
          <div className="profile-scan-line"></div>
        </div>
      </div>
    </div>
  );
};

export default About;
