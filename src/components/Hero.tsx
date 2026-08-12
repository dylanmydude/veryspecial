export function Hero() {
  return (
    <section className="page-section page-section--hero" aria-labelledby="hero-heading">
      <div className="site-container editorial-grid">
        <h1 className="hero__heading" id="hero-heading">
          <span className="hero__heading-line">We build websites</span>
          <span className="hero__heading-line">and software</span>
          <span className="hero__heading-line">for businesses.</span>
        </h1>

        <p className="hero__meta hero__meta--location">Based in South Africa</p>
        <p className="hero__meta hero__meta--services">
          Websites / Software / Photography
        </p>
        <a
          className="hero__cta interactive-link"
          href="#contact"
          data-cursor="60"
          data-magnetic="3"
        >
          <span className="interactive-link__label">Start a project</span>
          <span className="interactive-link__arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
