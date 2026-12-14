import { MdVerified } from "react-icons/md";
import { FaGraduationCap, FaAward, FaSearch, FaShieldAlt, FaLinux, FaBriefcase } from "react-icons/fa";
import "./styles/Career.css";

const educationData = [
  {
    title: "Cybersecurity Intern (Virtual)",
    institution: "ShadowFox",
    location: "Remote / Virtual",
    date: "Oct 2026",
    description:
      "Executed authorized Nmap SYN/service scans, configured Kali Linux & Windows 10 VMware host-only labs, and documented network reconnaissance evidence.",
    icon: <FaBriefcase />,
  },
  {
    title: "Bachelor of Technology – Computer Science & Engineering (Cyber Security)",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab (CGPA: 7.00/10.00)",
    date: "Aug’ 23 – May’ 27",
    description:
      "Specializing in SOC operations, application security, AWS cloud security, GRC governance, and smart contract security. Ranked in Top 1% globally on TryHackMe.",
    icon: <FaGraduationCap />,
  },
  {
    title: "Intermediate (96%) & Matriculation (10.0 CGPA)",
    institution: "Narayana Junior College / Jaya IIT Olympiad School",
    location: "Telangana, India",
    date: "2020 – 2023",
    description:
      "Completed higher secondary (96%) and secondary schooling (10.0 CGPA) with strong foundations in mathematics and computer science.",
    icon: <FaGraduationCap />,
  },
];

const certificationsData = [
  {
    title: "CompTIA CySA+ (CS0-003)",
    subtitle: "CompTIA",
    date: "SEP '26",
    description:
      "Cybersecurity Analyst certification validating threat detection, SIEM telemetry analysis, vulnerability management, and incident response.",
    link: "https://cp.certmetrics.com/comptia/en/public/verify/credential/bd1324991eb44955afdf47a35cf7eb2d",
    icon: <FaShieldAlt />,
  },
  {
    title: "CompTIA PenTest+",
    subtitle: "CompTIA",
    date: "SEP '26",
    description:
      "Validated penetration testing, scoping, vulnerability exploitation, web/network testing, and remediation reporting.",
    link: "https://cp.certmetrics.com/comptia/en/public/verify/credential/cb2ec818204a47a28594b611b7378dec",
    icon: <FaShieldAlt />,
  },
  {
    title: "CompTIA Security+ (SY0-701)",
    subtitle: "CompTIA",
    date: "MAY '26",
    description:
      "Core security operations, identity/access management, cryptography, enterprise architecture, and GRC risk governance.",
    link: "https://cp.certmetrics.com/comptia/en/public/verify/credential/fd9ada603caf44219fc34dc73504dc23",
    icon: <FaShieldAlt />,
  },
  {
    title: "AWS Certified Solutions Architect – Associate",
    subtitle: "Amazon Web Services",
    date: "MAR '26",
    description:
      "Validated expertise designing secure, resilient, least-privilege cloud architectures across AWS IAM, VPC, EC2, and S3.",
    link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/581e2015561649a9ab485dd46bb70a2b",
    icon: <FaAward />,
  },
  {
    title: "Quick Heal Certified Digital Forensics Investigator",
    subtitle: "Quick Heal Academy",
    date: "MAR '26",
    description:
      "Certified in Digital Forensics & Incident Response (DFIR), evidence acquisition, triage, and incident investigation.",
    link: "https://lms.quickhealacademy.com/certificates/verification/exam?id=LPU-0000-223491",
    icon: <FaSearch />,
  },
  {
    title: "Linux System Administration (RH124 & RH134)",
    subtitle: "Red Hat Academy",
    date: "JUN-JUL '25",
    description:
      "Hands-on RHEL administration covering systemd services, permissions, networking, security hardening, and Bash automation.",
    link: "https://www.credly.com/badges/49ffbc69-6741-429b-824f-79fa73a86386/public_url",
    icon: <FaLinux />,
  },
  {
    title: "CompTIA Network+ (N10-009)",
    subtitle: "CompTIA",
    date: "JUN '25",
    description:
      "Demonstrated proficiency in TCP/IP networking, DNS, routing, network security, and infrastructure troubleshooting.",
    link: "https://cp.certmetrics.com/comptia/en/public/verify/credential/8VTTDEH5X1QQ29S2",
    icon: <FaShieldAlt />,
  },
];

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2 className="career-title">
          Experience, Education <span>&</span>
          <br />Certifications
        </h2>

        <div className="career-columns">
          <div className="career-col">
            <div className="col-label">
              <span className="col-label-dot" />
              Experience &amp; Education
            </div>
            {educationData.map((edu, i) => (
              <div className="edu-card" key={i}>
                <div className="edu-icon">{edu.icon}</div>
                <div className="edu-body">
                  <h4>{edu.title}</h4>
                  <p className="edu-institution">{edu.institution}</p>
                  <p className="edu-location">{edu.location}</p>
                  <p className="edu-desc">{edu.description}</p>
                  <span className="edu-date">{edu.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="career-divider" />

          <div className="career-col">
            <div className="col-label">
              <span className="col-label-dot" />
              Verified Certifications
            </div>
            <div className="cert-list">
              {certificationsData.map((cert, i) => (
                <div className="cert-item" key={i}>
                  <div className="cert-item-icon">{cert.icon}</div>
                  <div className="cert-item-body">
                    <div className="cert-item-header">
                      <h4>{cert.title}</h4>
                      {cert.link && (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="verify-link"
                          data-cursor="disable"
                          aria-label="Verify Credential"
                          title="Verify Credential"
                        >
                          <MdVerified />
                        </a>
                      )}
                    </div>
                    <p className="cert-item-sub">{cert.subtitle}</p>
                    <p className="cert-item-desc">{cert.description}</p>
                    <span className="cert-item-date">{cert.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
