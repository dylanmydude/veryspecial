import Image from "next/image";

export function SelectedWork() {
  return (
    <section className="page-section work-section" id="work" aria-labelledby="work-heading">
      <div className="site-container">
        <h2 className="work-section__label" id="work-heading">
          SELECTED WORK
        </h2>

        <article className="project-feature" aria-labelledby="dylan-luke-heading">
          <header className="editorial-grid project-feature__header">
            <p className="project-feature__number">01</p>
            <h3 className="project-feature__title" id="dylan-luke-heading">
              Dylan Luke Photography
            </h3>
          </header>

          <figure className="project-feature__media">
            <a
              className="project-feature__media-link"
              href="https://dylanluke.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View the Dylan Luke Photography project"
              data-cursor="60"
              data-cursor-variant="project"
            >
              <Image
                className="project-feature__image"
                src="/work/dylan-luke/hero.webp"
                alt="Dylan Luke Photography homepage with layered architectural photographs and large Dylan Luke lettering"
                width={1920}
                height={894}
                sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1495px) 92vw, 1400px"
              />
            </a>
          </figure>

          <div className="editorial-grid project-feature__details">
            <dl className="project-feature__metadata">
              <div>
                <dt>Type</dt>
                <dd>Photography portfolio</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>Website Design / Development</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>2026</dd>
              </div>
            </dl>

            <p className="project-feature__description">
              A minimal photography portfolio built around large-format imagery, responsive
              layouts and fast static delivery.
            </p>

            <a
              className="project-feature__cta interactive-link"
              href="https://dylanluke.com"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="58"
              data-magnetic="3"
            >
              <span className="interactive-link__label">View project</span>
              <span className="interactive-link__arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
