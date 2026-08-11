export function Header() {
  return (
    <header className="site-header" id="top">
      <div className="site-container editorial-grid site-header__inner">
        <a className="site-header__wordmark" href="#top">
          VERYSPECIAL
        </a>

        <nav className="site-header__navigation" aria-label="Primary navigation">
          <ul>
            <li>
              <a className="interactive-link" href="#work">
                <span className="interactive-link__label">WORK</span>
              </a>
            </li>
            <li>
              <a className="interactive-link" href="#services">
                <span className="interactive-link__label">SERVICES</span>
              </a>
            </li>
            <li>
              <a className="interactive-link" href="#contact">
                <span className="interactive-link__label">CONTACT</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
