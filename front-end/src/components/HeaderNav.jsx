export default function HeaderNav({title, pilotName}) {
  return (
    <header className="header-nav">
      <div className="header-nav__title">
        <h1>{title || "Campus Accessibility System"}</h1>
        <span className="header-nav__pilot-name">{pilotName || "Howell Building piolt"}</span>
        </div>

        <nav className="header-nav__links">
            <a href="#student" className = "nav-link active">Student Information</a>
            <a href="#staff" className = "nav-link">  Staff Access</a>
        </nav>
    </header>
  )
}