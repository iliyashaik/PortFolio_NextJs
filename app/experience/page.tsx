import type { Metadata } from "next";
import ScrollReveal from "../components/ScrollReveal";
import "./experience.scss";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience of Iliyaz Ahmed — Full-Stack Developer.",
};

const experiences = [
  {
    date: "2024 — Present",
    role: "Software Engineer",
    company: "IKEA",
    desc: "Led frontend development using React and TypeScript, owning UI architecture and feature delivery. Implemented Cypress-based test automation to ensure application reliability and reduce regression issues and integrated Sentry to proactively identify and resolve production issues. Built CI/CD pipelines with GitHub Actions and actively contributed to product and architectural decisions in cross-functional teams. Implementing analytics-driven features with Google Analytics and building scalable microservices architecture with AI-driven solutions.",
    tags: ["React", "TypeScript", "Cypress", "MSAL", "Sentry", "CI/CD", "AI", "GCP"],
  },
  {
    date: "Jul 2022 — Jul 2024",
    role: "Senior Consultant",
    company: "Capgemini Sverige AB",
    desc: "Built real-time monitoring and analytics dashboards spanning checkout, shopping, customer fulfilment, and store operations. Visualized end-to-end customer journeys and business-critical incidents across markets, enabling faster incident response and operational decisions.",
    tags: ["React", "TypeScript", "Redux", "Chart.js", "REST APIs"],
  },
  {
    date: "Feb 2021 — Jul 2022",
    role: "Consultant",
    company: "Capgemini Sverige AB",
    desc: "Built and maintained end-to-end customer journey applications for a U.S.-based insurance platform using Angular and Express.js, delivering scalable and secure user-focused solutions.",
    tags: ["Angular", "Express.js", "TypeScript", "Node.js", "REST APIs"],
  },
  {
    date: "2019 — 2021",
    role: "Junior Software Developer",
    company: "Sterling Software Pvt Ltd",
    desc: "Built responsive Angular interfaces for an investment platform serving users across 26 mutual-fund providers. Contributed reusable portfolio-management components, backend API integration, transaction workflows, form validation, and secure login and OTP experiences.",
    tags: ["Angular", "TypeScript", "Financial workflows", "Node.js", "Express.js", "AWS"],
  },
];

const ExperiencePage = () => {
  return (
    <ScrollReveal>
      <section className="section page-section" id="experience">
        <div className="container">
          <h2 className="section__title">Experience</h2>
          <p className="section__subtitle">My professional journey</p>
          <div className="timeline">
            {experiences.map((exp) => (
              <div className="timeline__item" key={exp.company + exp.date}>
                <div className="timeline__dot"></div>
                <div className="timeline__content">
                  <span className="timeline__date">{exp.date}</span>
                  {(
                    <>
                      <h3 className="timeline__role">{exp.role}</h3>
                      <p className="timeline__company">{exp.company}</p>
                      <p className="timeline__desc">{exp.desc}</p>
                    </>
                  )}
                  <div className="timeline__tags">
                    {exp.tags.map((tag) => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

export default ExperiencePage;
