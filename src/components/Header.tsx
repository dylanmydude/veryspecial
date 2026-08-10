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
              <a href="#work">WORK</a>
            </li>
            <li>
              <a href="#services">SERVICES</a>
            </li>
            <li>
              <a href="#contact">CONTACT</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
