import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1>Janshrutt Narula</h1>
        <p>Full-Stack Developer | Computer Science & Engineering</p>
        <div className="header-links">
          <a href="mailto:janshrutnarula@gmail.com">janshrutnarula@gmail.com</a>
          <a href="https://github.com/Janshrutt13" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/Janshrutnarula" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </header>
  );
}

export default Header;
