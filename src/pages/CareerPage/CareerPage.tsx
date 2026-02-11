import { useState } from "react";
import { INDUSTRIES } from "../../constants/Assets";

import {
  Users,
  Lightbulb,
  GraduationCap,
  HeartHandshake,
  TrendingUp,
  Globe,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import "../../shared/services-shared.css";
import "./CareerPage.css";

/* ================= CHOOSE US TABS DATA ================= */
const careersContent = {
  culture: {
    heading: "Our Work Culture",
    points: [
      {
        title: "People-First Mindset",
        desc: "We value respect, transparency, and collaboration across teams.",
      },
      {
        title: "Continuous Learning",
        desc: "Upskilling, mentoring, and real-world problem solving every day.",
      },
      {
        title: "Innovation Driven",
        desc: "We encourage fresh ideas and empower teams to experiment.",
      },
      {
        title: "Work-Life Balance",
        desc: "Flexible environments that support personal and professional life.",
      },
    ],

    sideTitle: "What Defines Our Culture",
    highlights: [
      "Collaborative team environment",
      "Open communication",
      "Growth-focused leadership",
    ],
  },

  whyus: {
    heading: "Why Work With Us",
    points: [
      {
        title: "Career Growth",
        desc: "Clear career paths and opportunities to grow with the company.",
      },
      {
        title: "Meaningful Work",
        desc: "Solve real business challenges using modern technologies.",
      },
      {
        title: "Global Exposure",
        desc: "Work with international clients and diverse teams.",
      },
      {
        title: "Supportive Leadership",
        desc: "Guidance, feedback, and trust from experienced leaders.",
      },
    ],

    sideTitle: "What You Gain at Aara",
    highlights: [
      "Long-term career stability",
      "Skill advancement",
      "Inclusive workplace",
    ],
  },
};

const ServicesPage = () => {
  const [activeTab, setActiveTab] =
    useState<keyof typeof careersContent>("culture");

  const activeData = careersContent[activeTab];

  return (
    <div className="services-scope">
      {/* ================= HERO ================= */}
      <section className="services-hero-2">
        <div className="hero-overlay-2" />
        <h1 className="hero-main-title">Careers</h1>

        <p className="hero-description">
          Be a member of the Aara team. We are a team of thinkers and doers who
          share the same vision.
        </p>

        <a
          href="https://aaratech.greythr.com/hire/jobs/"
          className="career-btn"
          target="blank">
          <span>See Current Openings</span>
          <span className="career-btn-icon">→</span>
        </a>

        <div className="hero-tabs-wrapper"></div>
      </section>

      <section className="careers-cta">
        <h2 className="cta-title">
          At Aara, a job isn’t just a job it’s who you are.
        </h2>
        <p className="cta-description">
          We value professional and personal growth, inspiring you to challenge
          yourself, learn continuously, and reach new heights at Aara.
        </p>

        <div className="cta-contact">
          <a href="mailto:careers@aaratechinc.com" className="cta-pill">
            <span className="cta-icon">✉</span>
            careers@aaratechinc.com
          </a>

          <a href="tel:+19083723137" className="cta-pill">
            <span className="cta-icon">☎</span>
            +1 (908) 372-3137
          </a>
        </div>
      </section>
      <section className="careers-premium">
        <div className="section-header-2">
          <span className="section-label-2">Careers</span>
          <h2 className="section-headline-2">
            <span className="title-red-2">Careers at</span>{" "}
            <span className="title-blue-2">Aara</span>
          </h2>
          <div className="headline-underline-2"></div>
          <p className="careers-subtitle">
            Build your career in an environment that values growth, innovation,
            and people.
          </p>
        </div>

        {/* Tabs */}
        <div className="careers-tabs">
          <button
            className={`tab ${activeTab === "culture" ? "active" : ""}`}
            onClick={() => setActiveTab("culture")}>
            <Users size={18} />
            Our Culture
          </button>

          <button
            className={`tab ${activeTab === "whyus" ? "active" : ""}`}
            onClick={() => setActiveTab("whyus")}>
            <Briefcase size={18} />
            Why Aara
          </button>
        </div>

        {/* Content */}
        <div className="careers-content">
          <h3 className="content-heading">{activeData.heading}</h3>

          <div className="content-grid">
            {activeData.points.map((item, index) => {
              const icons = [
                <HeartHandshake />,
                <GraduationCap />,
                <Lightbulb />,
                <ShieldCheck />,
                <TrendingUp />,
                <Globe />,
              ];

              return (
                <div key={index} className="content-card">
                  <span className="icon-wrap">
                    {icons[index % icons.length]}
                  </span>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FOOTER CTA ================= */}
      <section className="footer-cta-section">
        <div className="footer-cta-container">
          <h2 className="footer-cta-headline">
            What can we help you to achieve today?
          </h2>
          <button className="footer-cta-btn">CONTACT</button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
