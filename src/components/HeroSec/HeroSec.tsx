import "./Hero.css";
import { BRAND } from "../../constants/Assets";

const HeroSec: React.FC = () => {
  return (
    <section className="hero">
      
      {/* LEFT SIDE IMAGE */}
      <div
        className="hero-left"
        style={{ backgroundImage: `url(${BRAND.homeHero})` }}
      ></div>

      {/* RIGHT SIDE TEXT */}
      <div className="hero-right">
        <h1>
          GROW YOUR <br />
          DREAM BRAND WITH <br />
          <span>OUR DEVELOPER</span>
        </h1>

        <p>
          At Aara Tech, we build modern software and AI solutions that help
          businesses grow faster, work smarter, and deliver better digital
          experiences.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">EXPLORE OUR SERVICES</button>
          <button className="btn-secondary">CONTACT</button>
        </div>
      </div>

    </section>
  );
};

export default HeroSec;
