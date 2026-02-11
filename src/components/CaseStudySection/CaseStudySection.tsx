import React from "react";
import "./CaseStudySection.css";

const CaseStudySection: React.FC = () => {
  return (
    <section className="case-section">
      {/* HEADER */}
      <div className="case-header">
        <div>
          <h2>Who We Are?</h2>
          <p>Case Study</p>
        </div>

        <button className="view-all">VIEW ALL</button>
      </div>

      {/* CARDS */}
      <div className="case-cards">

        {/* CARD 1 – LIGHT */}
        <div className="case-card highlight">
          <span className="tag">Case Study</span>
          <h3>Transforming Reinsurance Claims Management</h3>
          <p>
            Convert Old Mainframe Assembler Programs To Modern COBOL
            For Easier Maintenance And Modernization.
          </p>
          <div className="arrow-btn">➜</div>
        </div>

        {/* CARD 2 */}
        <div className="case-card image-card card-1">
          <span className="tag">Case Study</span>
          <h3>Establishing a Modern Digital Banking Experience</h3>
          <div className="arrow-btn">➜</div>
        </div>

        {/* CARD 3 */}
        <div className="case-card image-card card-2">
          <span className="tag">Case Study</span>
          <h3>Empowering Digital Identity</h3>
          <div className="arrow-btn">➜</div>
        </div>

        {/* CARD 4 */}
        <div className="case-card image-card card-3">
          <span className="tag">Case Study</span>
          <h3>Embracing Phygital Banking</h3>
          <div className="arrow-btn">➜</div>
        </div>

      </div>
    </section>
  );
};

export default CaseStudySection;
