import "./AboutPage.css";
import { ABOUT, COMMITMENT, TEAM } from "../../constants/Assets";

import { useState } from "react";
const AboutPage = () => {
  const [selectedMember, setSelectedMember] = useState<any>(null);
  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-section">
        <div className="about-container">
          {/* LEFT TEXT */}
          <div className="about-text">
            <h2>About Us</h2>
            <p>
              AURA Tech Pvt. Ltd. was founded with a clear vision to build
              reliable and innovative digital solutions for modern businesses.
              With a strong focus on quality, collaboration, and innovation, we
              support businesses in their digital transformation journey.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="about-image">
            <img src={ABOUT.hero} alt="AURA TECH" />
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="vision-mission">
        <div className="vm-card">
          {/* LEFT SIDE – Image */}
          <div className="vm-left">
            <img src={ABOUT.plan} alt="Planning" />
          </div>

          {/* RIGHT SIDE – Vision & Mission */}
          <div className="vm-content">
            {/* Vision */}
            <div className="vm-block">
              <img src={ABOUT.visionIcon} alt="Vision icon" className="vm-icon" />
              <h3>Our Vision</h3>
              <p>
                To be a globally trusted technology partner, delivering
                innovative and scalable digital solutions that empower modern
                businesses. We aim to help organizations adapt to changing
                market demands through reliable, future-ready technologies.
              </p>
            </div>

            {/* Mission */}
            <div className="vm-block">
              <img src={ABOUT.missionIcon} alt="Mission icon" className="vm-icon" />
              <h3>Our Mission</h3>
              <p>
                To create value-driven technology solutions by blending
                innovation with deep business expertise and customer-focused
                execution. We work closely with our clients to understand their
                unique challenges and deliver solutions that create real
                business impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="commitment">
        <h2>We are committed to</h2>

        <div className="commitment-grid">
          {/* Innovation */}
          <div className="commitment-item">
            <div className="commitment-text">
              <h4>Innovation</h4>
              <p>
                We design intelligent digital solutions using modern and
                emerging technologies. Our approach blends creativity,
                automation, and scalability to solve real business challenges.
                We continuously evolve to help businesses stay competitive in a
                fast-changing digital world.
              </p>
            </div>
            <div className="commitment-image">
              <img src={COMMITMENT.innovation} alt="AURA TECH" />
            </div>
          </div>

          {/* Quality */}
          <div className="commitment-item reverse">
            <div className="commitment-text">
              <h4>Quality</h4>
              <p>
                We deliver reliable, secure, and high-quality digital solutions.
                Our processes focus on accuracy, performance, and long-term
                stability. Every solution is carefully tested to meet real-world
                business needs and expectations.
              </p>
            </div>
            <div className="commitment-image">
              <img src={COMMITMENT.quality} alt="AURA TECH" />
            </div>
          </div>

          {/* Collaboration */}
          <div className="commitment-item">
            <div className="commitment-text">
              <h4>Collaboration</h4>
              <p>
                We work closely with our clients as trusted partners. Open
                communication and teamwork guide every stage of our process.
                Together, we build strong, long-term relationships that drive
                shared success.
              </p>
            </div>
            <div className="commitment-image">
              <img src={COMMITMENT.collaboration} alt="AURA TECH" />
            </div>
          </div>

          {/* Customer Success */}
          <div className="commitment-item reverse">
            <div className="commitment-text">
              <h4>Customer Success</h4>
              <p>
                We put our customers at the center of everything we do. By
                ensuring timely delivery and reliable execution, we build trust.
                Our focus is on consistent excellence that drives lasting
                business value.
              </p>
            </div>
            <div className="commitment-image">
              <img src={COMMITMENT.customer} alt="AURA TECH" />
            </div>
          </div>

          {/* People & Growth */}
          <div className="commitment-item">
            <div className="commitment-text">
              <h4>People & Growth</h4>
              <p>
                We believe our people are the foundation of our success. Through
                continuous learning, innovation, and collaboration, we empower
                our team. This culture of growth enables us to deliver better
                solutions for our clients.
              </p>
            </div>
            <div className="commitment-image">
              <img src={COMMITMENT.people} alt="AURA TECH" />
            </div>
          </div>
        </div>
      </section>

      {/* MANAGEMENT */}
      <section className="team-section">
        <h2>Our Management Team</h2>

        <div className="team-container">
          <div className="team-card">
            <img src={TEAM.balamurugan} alt="AURA TECH" />
            <h3>Balamurugan Ramanathan</h3>
            <div className="role">Chairman</div>
            <div className="leader-desc">
              <p>
                Bala founded VIT Consultancy Private Limited upon his return
                from Singapore in 2003 with an agenda of being “socially
                responsible”.With over 2 decades of IT Industry experience, ..
              </p>
              <button
                className="read-more-btn"
                onClick={() =>
                  setSelectedMember({
                    name: "Balamurugan Ramanathan",
                    role: "Chairman",
                    desc: "Bala founded VIT Consultancy Private Limited upon his return from Singapore in 2003 with an agenda of being “socially responsible”.With over 2 decades of IT Industry experience, Bala shaped the strategies that led to the exponential offshore growth of VIT Consultancy Private Limited reaching a crescendo of over 1000+ associates in 2012, when he decided to turn his attention to his long simmering passion “agriculture”. Bala is involved in the strategic direction of the Company and acts as a Chief mentor to the management team. Prior to founding Aara Tech, Bala spent several years in Singapore co-founding few IT companies and bringing them to fruition as successful challengers in Singapore IT space. Bala is an Electronics and Communication graduate from Bharathidasan University, India. He is quick-witted and a fast decision maker. During his spare time, Bala gets into certain unique philanthropic activities such as maintaining, cleaning old temples of South India.",
                    img: TEAM.balamurugan,
                  })
                } // replace f1 etc. for each card
              >
                Read More
              </button>
            </div>
          </div>

          <div className="team-card">
            <img src={TEAM.ravi} alt="AURA TECH" />
            <h3>Senior Vice President</h3>
            <div className="role">Ravi Tadepalli</div>
            <div className="leader-desc">
              <p>
                Ravi has an overall twenty two years of experience in IT
                Industry, who started his career from TCS in the year 1996. His
                last assignment was with Wipro Technologies.
              </p>
              <button
                className="read-more-btn"
                onClick={() =>
                  setSelectedMember({
                    name: "Ravi Tadepalli",
                    role: "Senior Vice President",
                    desc: [
                      "Ravi has an overall twenty two years of experience in IT Industry, who started his career from TCS in the year 1996. His last assignment was with Wipro Technologies. Before joining Wipro, he worked as Global Delivery Head at VIT, managing all responsibilities that included, handling the entire IT delivery operations, Projects Delivery, Client Relationship, Risk & Compliance and was instrumental in setting high Quality delivery standards for greater customer delight. He moved to Wipro during the transition and worked as General Manager managing the delivery for various initiatives of CITI..",

                      "Ravi had also worked at Citibank from 1999 to 2010 at various levels, managing multiple projects in Banking of various levels of complexities, strict schedules, resource constraints and technologies. Ravi has completed his Master’s in Technology (Mechanical Engineering) from Indian Institute of Technology, Kharagpur.",
                    ],

                    img: TEAM.ravi,
                  })
                } // replace f1 etc. for each card
              >
                Read More
              </button>
            </div>
          </div>

          <div className="team-card">
            <img src={TEAM.chandra} alt="AURA TECH" />
            <h3>Chandra</h3>
            <div className="role">Chief Mentor</div>
            <div className="leader-desc">
              <p>
                Chandra, our Chief Mentor in Strategic Consulting, specializes
                in banking solutions with over 25+ years of experience.
              </p>
              <button
                className="read-more-btn"
                onClick={() =>
                  setSelectedMember({
                    name: "Chandra",
                    role: "Chief Mentor",
                    desc: [
                      "Chandra, our Chief Mentor in Strategic Consulting, specializes in banking solutions with over 25+ years of experience. He has extensive expertise in Core Banking, Digitization, Governance, and Financial Risk Technologies, consulting for both established and startup banks across the Middle East and Africa. His career includes roles in global banks focusing on end-to-end technology solutions, risk management, regulatory compliance, and innovation. Chandra’s strategic insights drive global strategy, customer experience enhancement, and process digitization, and he has significant experience in risk management, cyber security, and regulatory representation. His leadership and expertise are crucial in delivering transformative outcomes for our clients in the banking sector.",
                    ],

                    img: TEAM.chandra,
                  })
                } // replace f1 etc. for each card
              >
                Read More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM MODAL */}
      {selectedMember && (
        <div className="team-modal-overlay" role="dialog" aria-modal="true">
          <div className="team-modal">
            <button
              className="team-modal-close"
              onClick={() => setSelectedMember(null)}
              aria-label="Close">
              <span className="close-icon"></span>
            </button>

            <div className="team-modal-image-wrap">
              <img
                src={selectedMember.img}
                alt={selectedMember.name}
                className="team-modal-img"
              />
            </div>

            <h3 className="team-modal-name">{selectedMember.name}</h3>
            <p className="team-modal-role">{selectedMember.role}</p>
            <div className="team-modal-desc">
              {Array.isArray(selectedMember?.desc) ? (
                selectedMember.desc.map((para: string, index: number) => (
                  <p key={index}>{para}</p>
                ))
              ) : (
                <p>{selectedMember?.desc}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* approach-2 */}
      <section className="approach-2-section">
        <div className="approach-2-container">
          {/* LEFT IMAGE */}
          <div className="approach-2-image">
            <img src={ABOUT.approach} alt="Approch" />
          </div>

          {/* RIGHT CONTENT */}
          <div className="approach-2-content">
            <h2>
              <strong>Our approach</strong>
            </h2>

            <p className="approach-2-desc">
              We deliver real business outcomes with a strong focus on strategy,
              execution, cost efficiency, and measurable success.
            </p>

            <ul className="approach-2-list">
              <li>Simple</li>
              <li>Scalable</li>
              <li>Value-Driven</li>
              <li>On-Time Delivery</li>
              <li>Cost Efficiency</li>
              <li>Client Partnership</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BTO */}
      <section className="bto-section">
        <div className="bto-container">
          {/* LEFT CONTENT */}
          <div className="bto-left">
            <h2>
              <strong>Business Technology Optimization (BTO)</strong>
            </h2>

            <p>
              Our BTO Framework aligns IT Strategy, Applications, and Operations
              to improve efficiency, control costs, and manage risk—without
              disrupting daily business.
            </p>

            <ul>
              <li>Optimize the Business Value of IT</li>
              <li>Control Costs and Improve Efficiency</li>
              <li>Align IT Initiatives with Business Goals</li>
              <li>Minimize Operational and Compliance Risks</li>
            </ul>
          </div>

          {/* RIGHT CONTENT */}
          <div className="bto-right">
            <h3>
              <strong>BTO Lifecycle</strong>
            </h3>

            <div className="bto-lifecycle">
              <div className="bto-step">
                Strategy
                <br />
                <span>1</span>
              </div>
              <div className="bto-step">
                Design
                <br />
                <span>2</span>
              </div>
              <div className="bto-step">
                Build
                <br />
                <span>3</span>
              </div>
              <div className="bto-step">
                Deploy
                <br />
                <span>4</span>
              </div>
              <div className="bto-step">
                Operate
                <br />
                <span>5</span>
              </div>
              <div className="bto-step">
                Optimize
                <br />
                <span>6</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="delivery-model">
        <div className="delivery-container">
          {/* LEFT CONTENT */}
          <div className="delivery-left">
            <h3>
              <strong>Our Delivery Model</strong>
            </h3>
            <p>Right resourcing for speed, scale, and cost advantage</p>
            <span className="delivery-line"></span>
          </div>

          {/* RIGHT CONTENT */}
          <div className="delivery-right">
            <ul>
              <li>
                <strong>Onsite</strong> – Business alignment and real-time
                proximity
              </li>
              <li>
                <strong>Offshore </strong>– Cost-effective, scalable 24x7
                delivery
              </li>
              <li>
                <strong>Offsite / Nearshore</strong> – Faster turnaround with
                regional efficiency
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>
          <strong>
            What can we <span>help you to achieve</span> <p>today?</p>
          </strong>
        </h2>
        <button className="cta-btn">CONTACT</button>
      </section>
    </div>
  );
};

export default AboutPage;
