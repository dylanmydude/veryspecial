export function Contact() {
  return (
    <section className="page-section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="site-container editorial-grid">
        <h2 className="contact-section__heading" id="contact-heading">
          <span className="contact-section__heading-line">HAVE SOMETHING</span>
          <span className="contact-section__heading-line">IN MIND?</span>
        </h2>

        <a
          className="contact-section__email"
          href="mailto:hello@veryspecial.co.za"
          data-cursor="60"
          data-magnetic="3"
        >
          hello@veryspecial.co.za
        </a>
      </div>
    </section>
  );
}
