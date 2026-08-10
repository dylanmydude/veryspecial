const services = [
  {
    number: "01",
    title: "Websites",
    description: "Design and development of fast, modern business websites.",
  },
  {
    number: "02",
    title: "Software",
    description:
      "Custom web applications and internal tools built around specific business requirements.",
  },
  {
    number: "03",
    title: "Photography",
    description: "Original photography for businesses, products and websites.",
  },
] as const;

export function Services() {
  return (
    <section className="page-section services-section" id="services" aria-labelledby="services-heading">
      <div className="site-container">
        <div className="editorial-grid">
          <h2 className="page-section__heading" id="services-heading">
            Services
          </h2>
        </div>

        <ol className="services-list">
          {services.map((service) => (
            <li className="editorial-grid service-row" key={service.number}>
              <span className="service-row__number" aria-hidden="true">
                {service.number}
              </span>
              <h3 className="service-row__title">{service.title}</h3>
              <p className="service-row__description">{service.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
