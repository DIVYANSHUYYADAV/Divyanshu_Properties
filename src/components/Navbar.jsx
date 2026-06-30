import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, Info, Building2, MapPin, Briefcase, Star, HelpCircle, Phone } from 'lucide-react'
import './Navbar.css'

const navLinks = [
  { path:'/', label:'Home', icon: Home },
  { path:'/about', label:'About', icon: Info },
  { path:'/properties', label:'Properties', icon: Building2 },
  { path:'/cities/lucknow', label:'Cities', icon: MapPin, dropdown:[
    { path:'/cities/mirzapur', label:'Mirzapur' },
    { path:'/cities/varanasi', label:'Varanasi' },
    { path:'/cities/prayagraj', label:'Prayagraj' },
    { path:'/cities/kanpur', label:'Kanpur' },
    { path:'/cities/lucknow', label:'Lucknow' },
  ]},
  { path:'/services', label:'Services', icon: Briefcase },
  { path:'/testimonials', label:'Testimonials', icon: Star },
  { path:'/faq', label:'FAQ', icon: HelpCircle },
  { path:'/contact', label:'Contact', icon: Phone },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          <div className="navbar__logo-icon">D</div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-main">Divyanshu</span>
            <span className="navbar__logo-sub">Properties</span>
          </div>
        </Link>

        <ul className="navbar__links">
          {navLinks.map(link => (
            link.dropdown ? (
              <li key={link.path} className="navbar__item navbar__item--dropdown"
                onMouseEnter={() => setDropdown(true)}
                onMouseLeave={() => setDropdown(false)}>
                <span className={`navbar__link ${location.pathname.startsWith('/cities') ? 'active' : ''}`}>
                  {link.label} <span className="navbar__caret">▾</span>
                </span>
                {dropdown && (
                  <ul className="navbar__dropdown">
                    {link.dropdown.map(d => (
                      <li key={d.path}>
                        <Link to={d.path} className="navbar__dropdown-link">{d.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={link.path} className="navbar__item">
                <Link to={link.path} className={`navbar__link ${location.pathname === link.path ? 'active' : ''}`}>
                  {link.label}
                </Link>
              </li>
            )
          ))}
        </ul>

        <a href="https://wa.me/918881784090?text=Hi%20Divyanshu%2C%20I%20want%20to%20enquire%20about%20a%20property." target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm navbar__cta">Get in Touch</a>

        <button className="navbar__burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${open ? 'open' : ''}`}>
        {navLinks.map(link => (
          <div key={link.path}>
            <Link to={link.path} className={`navbar__mobile-link ${location.pathname === link.path ? 'active' : ''}`}>
              <link.icon size={18} /> {link.label}
            </Link>
            {link.dropdown && link.dropdown.map(d => (
              <Link key={d.path} to={d.path} className="navbar__mobile-link navbar__mobile-link--sub">
                {d.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </nav>
  )
}
