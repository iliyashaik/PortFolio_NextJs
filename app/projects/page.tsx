import type { Metadata } from "next";
import ScrollReveal from "../components/ScrollReveal";
import "./projects.scss";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects built by Iliyaz Ahmed — AI dashboards, enterprise apps, e-commerce & more.",
};

const projects = [

  {
    title: "MSAL-Auth",
    desc: "A secure authentication flow using Microsoft Authentication Library (MSAL) and Microsoft Entra ID, supporting sign-in, sign-out, and token-based authentication.",
    tags: ["TypeScript", "MSAL", "Microsoft Entra ID"],
    url: "https://github.com/iliyashaik/MSAL-Auth",
  },
  {
    title: "Wells Fargo — Financial Services Platform",
    desc: "Developed responsive web pages for Wells Fargo using PrimeNG and Angular 7. Implemented JWT-based authentication, built various API endpoints, and created transaction pages for a global financial institution serving over 70 million customers.",
    tags: ["Angular", "PrimeNG", "TypeScript", "SCSS", "MySQL"],
    url: "https://www.wellsfargo.com",
  },
  {
    title: "myCAMS Online — Mutual Fund Investments",
    desc: "Built a single page web application for mutual fund investors to manage investments across various bank funds. Designed responsive GUI using Angular Material, implemented SMS-based app download links, and developed various transaction pages.",
    tags: ["Angular", "TypeScript", "Angular Material", "MySQL"],
    url: "https://mycams.camsonline.com/",
  },
  {
    title: "CAMS FinServ — Account Aggregator",
    desc: "Developed UI for an RBI-authorized Account Aggregator platform that consolidates financial holdings across Insurance, Mutual Funds, Equity, Government Bonds, ETFs, and more. Built responsive interfaces using Angular 7 and Bootstrap for all devices.",
    tags: ["Angular", "Bootstrap", "HTML", "CSS", "TypeScript"],
    url: "https://www.camsfinserv.com/",
  },
  {
    title: "Edge 360 — Mutual Fund Operations",
    desc: "Developed a platform for managing day-to-day mutual fund operations with live transaction status tracking, investor statement generation, and brokerage revenue monitoring. Built lazy-loading modules, implemented Invisible Google reCAPTCHA, and developed Node.js OAuth2 and REST API callback services.",
    tags: ["Angular", "Node.js", "TypeScript", "MySQL"],
    url: "https://edge360.camsonline.com",
  },
  {
    title: "Better Heads — Recruiting Platform",
    desc: "Contributed to a German-based recruiting platform that connects companies with the right recruiters and headhunters for each vacancy. Served as an optimal interface between companies and recruiting professionals.",
    tags: ["Angular", "TypeScript", "HTML", "CSS"],
    url: "https://www.betterheads.de/sec/en/",
  },
  {
    title: "weather_Angular",
    desc: "An Angular weather application with dynamic animated backgrounds that change based on real-time weather conditions.",
    tags: ["Angular", "HTML", "Weather API"],
    url: "https://github.com/iliyashaik/weather_Angular",
  },
  {
    title: "PortFolio_NextJs",
    desc: "A multilingual developer portfolio built with Next.js, TypeScript, responsive layouts, and interactive portfolio sections.",
    tags: ["Next.js", "TypeScript", "SCSS"],
    url: "https://github.com/iliyashaik/PortFolio_NextJs",
  },
  {
    title: "weather-app",
    desc: "A desktop application for checking weather details based on Indian PIN codes.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/iliyashaik/weather-app",
  },
  {
    title: "search-field",
    desc: "A JavaScript search-field interface and reusable search interaction implementation.",
    tags: ["JavaScript", "HTML", "CSS"],
    url: "https://github.com/iliyashaik/search-field",
  },
  {
    title: "Package-Repo",
    desc: "A JavaScript package repository for reusable package and dependency experiments.",
    tags: ["JavaScript", "npm"],
    url: "https://github.com/iliyashaik/Package-Repo",
  },
];

const ProjectsPage = () => {
  return (
    <ScrollReveal>
      <section className="section section--alt page-section" id="projects">
        <div className="container">
          <h2 className="section__title">Projects</h2>
          <div className="projects__grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3 className="project-card__title">
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    {project.title} <span aria-hidden="true">↗</span>
                  </a>
                </h3>
                <p className="project-card__desc">{project.desc}</p>
                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

export default ProjectsPage;
