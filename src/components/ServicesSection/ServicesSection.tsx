import "./ServicesSection.css";

type Service = {
  title: string;
  desc: string;
  icon: string;
};

const services: Service[] = [
  {
    title: "IT Services Outsourcing",
    desc: "Offshore software and application development services.",
    icon: "⚙️",
  },
  {
    title: "IT Strategy Consulting",
    desc: "Helping businesses with strong IT strategies.",
    icon: "👤",
  },
  {
    title: "Digital Solutions",
    desc: "Digital transformation using modern technologies.",
    icon: "💻",
  },
  {
    title: "Testing Services",
    desc: "Quality assurance and testing for apps.",
    icon: "🛠️",
  },
 
];

function ServicesSection() {
  return (
    <section className="services-section">
      <h2 className="section-title">Our Services</h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>

            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>

            <div className="service-link">
              Explore more <span>→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;
