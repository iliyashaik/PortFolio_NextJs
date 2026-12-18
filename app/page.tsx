'use client';

import Link from "next/link";
import { useTranslation } from "react-i18next";
import "./home.scss";

const LegacyHome = () => {
  return (
    <main className="home-page" id="content">

      <section className="home-intro" aria-labelledby="home-title">
        <p className="home-eyebrow">FULL-STACK SOFTWARE ENGINEER</p>
        <h1 className="home-intro__name" id="home-title">Iliyaz Ahmed Shaik</h1>
        <p className="home-intro__role">7+ years building accessible, dependable web products in Helsingborg, Sweden.</p>
      </section>

      <section className="home-about" id="about" aria-labelledby="about-title">
        <p className="home-eyebrow">ABOUT</p>
        <h2 className="home-hero__title" id="about-title">
          I build dependable digital products for complex, real-world work.
        </h2>
        <div className="home-hero__description">
          <p>
            Hi, I&apos;m Iliyaz, a full-stack software engineer with 7+ years of experience building scalable web applications with React, Angular, TypeScript, Node.js, and Express.
          </p>
          <p>
            I currently work at IKEA IT, where I develop workforce-planning experiences. My work spans frontend architecture, secure application flows, data-rich interfaces, testing, and production delivery.
          </p>
          <p>
            I care about making complex systems easier to understand, keeping interfaces accessible, and building software teams can evolve with confidence.
          </p>
          <p>
            I leverage AI-assisted automation to streamline delivery connecting Jira issues with GitHub pull requests, keeping ticket statuses in sync, and automatically transitioning issues to Done when their associated pull requests are merged.
          </p>
        </div>
      </section>

      <section className="home-career" id="experience" aria-labelledby="career-title">
        <p className="home-eyebrow">EXPERIENCE</p>
        <div className="home-career__list">
            <article className="home-career-row">
              <p className="home-career-row__date">2024 — PRESENT</p>
              <div className="home-career-row__main">
                <h3>Software Engineer <span>·</span> IKEA IT AB</h3>
                <p>Developing Kappla, a workforce capacity-planning product for store teams. Building organizational planning, role-based access, and scenario workflows with React and TypeScript.</p>
                <ul className="home-tags" aria-label="Technologies used"><li>React</li><li>TypeScript</li><li>MSAL</li><li>Zod</li><li>Cypress</li></ul>
              </div>
            </article>
            <article className="home-career-row">
              <p className="home-career-row__date">2021 — 2024</p>
              <div className="home-career-row__main">
                <h3>Senior Consultant <span>·</span> Capgemini Sverige AB</h3>
                <p>Built real-time operational dashboards for availability, customer fulfilment, store flow, and business-critical incidents across multiple markets.</p>
                <ul className="home-tags" aria-label="Technologies used"><li>Angular</li><li>Redux</li><li>Chart.js</li><li>REST APIs</li></ul>
              </div>
            </article>
            <article className="home-career-row">
              <p className="home-career-row__date">2019 — 2021</p>
              <div className="home-career-row__main">
                <h3>Junior Software Engineer <span>·</span> Sterling Software</h3>
                <p>Contributed to myCAMS, building responsive investment and portfolio workflows with Angular and integrating financial data with backend APIs.</p>
                <ul className="home-tags" aria-label="Technologies used"><li>Angular</li><li>TypeScript</li><li>MySQL</li><li>OTP</li></ul>
              </div>
            </article>
        </div>
        <Link href="/experience" className="home-text-link">View full experience <span aria-hidden="true">→</span></Link>
      </section>

      <section className="home-projects" id="projects" aria-labelledby="projects-title">
        <p className="home-eyebrow">SELECTED WORK</p>
        <h2 className="home-section-title" id="projects-title">A few products I&apos;ve helped build.</h2>
        <div className="home-project-list">
          <article className="home-project-row">
            <p className="home-project-row__index">01</p>
            <div><h3>Kappla <span>· IKEA</span></h3><p>Capacity planning and workforce change management for store teams.</p></div>
            <span className="home-project-row__arrow" aria-hidden="true">↗</span>
          </article>
          <article className="home-project-row">
            <p className="home-project-row__index">02</p>
            <div><h3>True Availability <span>· Capgemini</span></h3><p>Operational dashboards for availability, customer fulfilment, and store flow.</p></div>
            <span className="home-project-row__arrow" aria-hidden="true">↗</span>
          </article>
          <article className="home-project-row">
            <p className="home-project-row__index">03</p>
            <div><h3>myCAMS Online <span>· Sterling Software</span></h3><p>Investment, portfolio, and transaction workflows for mutual fund investors.</p></div>
            <span className="home-project-row__arrow" aria-hidden="true">↗</span>
          </article>
        </div>
        <Link href="/projects" className="home-text-link">More project details <span aria-hidden="true">→</span></Link>
      </section>

      <section className="home-skills" id="skills" aria-labelledby="skills-title">
        <p className="home-eyebrow">TOOLKIT</p>
        <h2 className="home-section-title" id="skills-title">Technologies I work with.</h2>
        <p>React · Angular · TypeScript · Next.js · Node.js · Express · PostgreSQL · MongoDB · Redis · Cypress · Playwright · Jest · GCP · Cloudflare</p>
      </section>

      <section className="home-contact" id="contact" aria-labelledby="contact-title">
        <p className="home-eyebrow">WHAT&apos;S NEXT</p>
        <h2 className="home-section-title" id="contact-title">Have a thoughtful problem to solve?</h2>
        <p>I&apos;m always glad to connect about good teams, useful products, and interesting engineering challenges.</p>
        <Link href="/contact" className="home-text-link">Get in touch <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}

const Home = () => {
  const { t } = useTranslation();

  return (
    <main className="home-page" id="content">
      <section className="portfolio-section" id="about" aria-labelledby="about-title">
        <h2 className="portfolio-heading" id="about-title">{t("portfolio.about.heading")}</h2>
        <p>{t("portfolio.about.paragraph1")}</p>
        <p>{t("portfolio.about.paragraph2")}</p>
        <p>{t("portfolio.about.paragraph3")}</p>
        <p>{t("portfolio.about.paragraph4")}</p>
      </section>

      <section className="portfolio-section" id="experience" aria-labelledby="experience-title">
        <h2 className="portfolio-heading" id="experience-title">{t("nav.experience")}</h2>
        <ol className="experience-list">
          <li className="experience-row">
            <time>2024 — Present</time>
            <div>
              <h3>Software Engineer · IKEA</h3>
              <p>Develop workforce capacity-planning applications for store teams, with React, TypeScript, role-based access, testing, and production delivery.</p>
              <ul className="technology-list"><li>React</li><li>TypeScript</li><li>MSAL</li><li>Zod</li><li>Cypress</li></ul>
            </div>
          </li>
          <li className="experience-row capgemini-row">
            <time>2021 — 2024</time>
            <div>
              <h3>Capgemini Sverige AB</h3>
              <div className="capgemini-positions">
                <div className="capgemini-position">
                  <span className="capgemini-position__dot" aria-hidden="true"></span>
                  <div>
                    <h4>Senior Consultant</h4>
                    <p className="capgemini-position__date">2022 — 2024</p>
                    <p>Built real-time operational dashboards spanning availability, customer fulfilment, store flow, and critical incidents across markets.</p>
                  </div>
                </div>
                <div className="capgemini-position">
                  <span className="capgemini-position__dot" aria-hidden="true"></span>
                  <div>
                    <h4>Consultant</h4>
                    <p className="capgemini-position__date">2021 — 2022</p>
                    <p>Built and maintained end-to-end customer journey applications for a U.S.-based insurance platform using Angular and Express.js.</p>
                  </div>
                </div>
              </div>
              <ul className="technology-list"><li>Angular</li><li>React</li><li>TypeScript</li><li>Redux</li><li>Chart.js</li><li>REST APIs</li></ul>
            </div>
          </li>
          <li className="experience-row">
            <time>2019 — 2021</time>
            <div>
              <h3>Junior Software Developer · Sterling Software Pvt Ltd</h3>
              <p>Built responsive investment and portfolio workflows for mutual fund investors with Angular and backend API integrations.</p>
              <ul className="technology-list"><li>Angular</li><li>TypeScript</li><li>MySQL</li><li>REST APIs</li></ul>
            </div>
          </li>
        </ol>
        <Link className="portfolio-link" href="/experience">{t("portfolio.viewResume")} <span aria-hidden="true">↗</span></Link>
      </section>

      <section className="portfolio-section" id="projects" aria-labelledby="projects-title">
        <h2 className="portfolio-heading" id="projects-title">{t("nav.projects")}</h2>
        <div className="project-list">
          <article className="project-row">
            <div>
              <h3><a href="https://github.com/iliyashaik/MSAL-Auth" target="_blank" rel="noopener noreferrer">MSAL-Auth ↗</a></h3>
              <p>A secure authentication flow using Microsoft Authentication Library (MSAL) and Microsoft Entra ID, supporting sign-in, sign-out, and token-based authentication.</p>
              <ul className="technology-list"><li>TypeScript</li><li>MSAL</li><li>Microsoft Entra ID</li></ul>
            </div>
          </article>
          <article className="project-row">
            <div>
              <h3><a href="https://github.com/iliyashaik/weather_Angular" target="_blank" rel="noopener noreferrer">Weather ↗</a></h3>
              <p>An Angular weather application with dynamic animated backgrounds that change based on real-time weather conditions.</p>
              <ul className="technology-list"><li>Angular</li><li>HTML</li><li>Weather API</li></ul>
            </div>
          </article>
          <article className="project-row">
            <div>
              <h3><a href="https://github.com/iliyashaik/PortFolio_NextJs" target="_blank" rel="noopener noreferrer">PortFolio_NextJs ↗</a></h3>
              <p>A multilingual developer portfolio built with Next.js, TypeScript, responsive layouts, and interactive portfolio sections.</p>
              <ul className="technology-list"><li>Next.js</li><li>TypeScript</li><li>SCSS</li></ul>
            </div>
          </article>
        </div>
        <Link className="portfolio-link" href="/projects">{t("portfolio.viewProjects")} <span aria-hidden="true">↗</span></Link>
      </section>

      <footer className="portfolio-credit">
        <p>Coded in <a href="https://code.visualstudio.com" target="_blank" rel="noopener noreferrer">Visual Studio Code</a> by Iliyaz Ahmed Shaik. Built with <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer">Next.js</a> and TypeScript, deployed with <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">Vercel</a>.</p>
      </footer>
    </main>
  );
};

export default Home;
