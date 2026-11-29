import { ProjectCarousel } from "@/components/ProjectCarousel";

export function SelectedWork() {
  return (
    <section className="page-section work-section" id="work" aria-labelledby="work-heading">
      <div className="site-container work-section__container">
        <h2 className="work-section__label" id="work-heading">
          SELECTED WORK
        </h2>

        <article
          className="editorial-grid project-feature"
          aria-labelledby="dylan-luke-heading"
        >
          <div className="project-feature__content">
            <header className="project-feature__header">
              <p className="project-feature__number">01</p>
              <h3 className="project-feature__title" id="dylan-luke-heading">
                Dylan Luke Photography
              </h3>
            </header>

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

          <ProjectCarousel />
        </article>

        <div className="concept-work" aria-labelledby="concept-work-heading">
          <h3 className="concept-work__heading" id="concept-work-heading">
            Concept Projects
          </h3>
          <p className="concept-work__note">
            Unofficial redesign demonstrations by VERYSPECIAL.
          </p>
          <ul className="concept-work__list">
            {[
              { name: "BSC Laboratory", href: "https://bsc.veryspecial.co.za/" },
              { name: "Blue Elephant Valets", href: "https://blueelephant.veryspecial.co.za/" },
              { name: "San Tomato", href: "https://santomato.veryspecial.co.za/" },
              { name: "Halvorsen Logistics", href: "https://halvorsen.veryspecial.co.za/" },
            ].map((project, index) => (
              <li key={project.href}>
                <span className="concept-work__number">0{index + 2}</span>
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.name}
                  <span aria-hidden="true">↗</span>
                </a>
                <span className="concept-work__kind">Concept</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
