import { useState } from "react";
import "./ContactPage.css";

const ContactPage = () => {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setResult("");

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "a61c96b8-6373-4ca2-92ff-cc71e8eeed5c");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("success");
        (event.target as HTMLFormElement).reset();
      } else {
        setResult("error");
      }
    } catch {
      setResult("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-scope">
      {/* HERO */}
      <header className="contact-hero">
        <div className="hero-content">
          <h1>Let's Talk Business</h1>
          <p>
            Partner with AARATech to build secure, scalable, and
            enterprise-grade digital solutions across the globe.
          </p>
          <span className="hero-badge">India • Singapore • USA • Malaysia</span>
        </div>
      </header>

      {/* FORM */}
      <section className="contact-form-section">
        <div className="contact-card">
          <h2>
            Send Us a <span>Message</span>
          </h2>

          <form className="contact-form" onSubmit={onSubmit}>
            {/* Hidden field to set email subject */}
            <input type="hidden" name="subject" value="New Enquiry from AaraTech Website" />

            <div className="form-grid">
              <input type="text" name="name" placeholder="Full Name" required />
              <input type="email" name="email" placeholder="Email Address" required />
              <input type="tel" name="phone" placeholder="Phone Number" required />
              <input type="text" name="country" placeholder="Country" required />
            </div>

            <textarea name="message" placeholder="Your Message" rows={5} required />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Submit Enquiry"}
            </button>

            {/* Status Messages */}
            {result === "success" && (
              <p className="form-status form-success">
                ✅ Thank you! Your message has been sent successfully. We'll get back to you soon.
              </p>
            )}
            {result === "error" && (
              <p className="form-status form-error">
                ❌ Something went wrong. Please try again or email us at hr@aaratech.com.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* OFFICES */}
      <section className="contact-info-section">
        <h2 className="section-title-2">
          Our <span>Global Offices</span>
        </h2>

        <div className="office-grid">
          {/* INDIA */}
          <article className="office-card">
            <h3>India</h3>
            <address>
              Unit No. 4A & 5, Ground Floor, Pinnacle Building, International
              Tech Park, Taramani, Chennai – 600113
            </address>

            <div className="office-contact-row">
              <div className="contact-item">
                <svg viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.7 3.9 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.6.6 4 .6.6 0 1 .4 1 1V21c0 .6-.4 1-1 1C10.6 22 2 13.4 2 3c0-.6.4-1 1-1h4.5c.6 0 1 .4 1 1 0 1.4.2 2.8.6 4 .1.4 0 .8-.3 1.1l-2.2 2.2z" />
                </svg>
                <span>+91 72999 78701</span>
              </div>

              <div className="contact-item">
                <svg viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <span>info@aaratech.com</span>
              </div>
            </div>

            <iframe
              title="India Office"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.746909385883!2d80.24358372507676!3d12.988032937328882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d639e6d0e93%3A0x8718b6737222397!2sAara%20Tech%20Private%20Limited!5e0!3m2!1sen!2sin!4v1768663114239!5m2!1sen!2sinoutput=embed"
              loading="lazy"
            />
          </article>

          {/* SINGAPORE */}
          <article className="office-card">
            <h3>Singapore</h3>
            <address>
              100 Jalan Sultan, #03-45, Sultan Plaza, Singapore – 199001
            </address>

            <div className="office-contact-row">
              <div className="contact-item">
                <svg viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <span>info@aaratech.com</span>
              </div>
            </div>

            <iframe
              title="Singapore Office"
              src="https://www.google.com/maps?q=100%20Jalan%20Sultan%20Singapore&output=embed"
              loading="lazy"
            />
          </article>

          {/* USA */}
          <article className="office-card">
            <h3>USA</h3>
            <address>39555 Orchard Hill Place, Novi, MI 48375</address>

            <div className="office-contact-row">
              <div className="contact-item">
                <svg viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <span>info@aaratech.com</span>
              </div>
            </div>

            <iframe
              title="USA Office"
              src="https://www.google.com/maps?q=39555%20Orchard%20Hill%20Place%20Novi&output=embed"
              loading="lazy"
            />
          </article>

          {/* MALAYSIA */}
          <article className="office-card">
            <h3>Malaysia</h3>
            <address>
              No. 15-2-2, Medan Niaga Mutiara Cheras, Jalan Cheras, Kuala Lumpur
              56100
            </address>

            <div className="office-contact-row">
              <div className="contact-item">
                <svg viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <span>info@aaratech.com</span>
              </div>
            </div>

            <iframe
              title="Malaysia Office"
              src="https://www.google.com/maps?q=Medan%20Niaga%20Mutiara%20Cheras&output=embed"
              loading="lazy"
            />
          </article>
        </div>
      </section>
    </section>
  );
};

export default ContactPage;