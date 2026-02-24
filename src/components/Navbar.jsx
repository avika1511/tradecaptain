import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-navy sticky top-0 z-[999] shadow-md">
      <div className="flex items-center justify-between px-6 md:px-12 h-16">
        {/* Logo */}
        <Link to="/" className="font-outfit text-xl md:text-2xl font-black text-white tracking-tight">
          TradeCaptain
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-8 list-none">
          {navLinks.map(link => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`text-sm font-medium transition-colors relative pb-1 ${
                  pathname === link.to
                    ? 'text-white nav-active-link'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                {pathname === link.to && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold-light rounded" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/join-now"
            className="border-2 border-white text-white bg-transparent px-5 py-2 rounded-full font-outfit font-semibold text-sm hover:bg-white/10 transition-all"
          >
            Join Now
          </Link>
          <Link
            to="/join-now"
            className="bg-gold-btn text-white px-5 py-2.5 rounded-full font-outfit font-bold text-sm hover:bg-[#b5750d] transition-all hover:-translate-y-px"
          >
            Start Investing
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-white text-xl p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`} />
        </button>
      </div>

      {/* Mobile Side Drawer — Left Side, Slim */}
      {menuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="lg:hidden fixed inset-0 bg-black/40 z-[998]"
            onClick={() => setMenuOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="lg:hidden fixed top-16 right-0 w-48 bg-navy z-[999] flex flex-col shadow-2xl rounded-bl-2xl">
            {/* Nav Links */}
            <div className="flex flex-col gap-0.5 px-3 py-3">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors text-right ${
                    pathname === link.to
                      ? 'text-gold-light font-bold bg-white/8'
                      : 'text-white/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                  {pathname === link.to && (
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold-light ml-2 mb-0.5" />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-2 px-3 pt-2 pb-3 border-t border-white/10">
              <Link
                to="/join-now"
                onClick={() => setMenuOpen(false)}
                className="border-2 border-white text-white text-center py-1.5 rounded-full font-outfit font-semibold text-xs hover:bg-white/10 transition-all"
              >
                Join Now
              </Link>
              <Link
                to="/join-now"
                onClick={() => setMenuOpen(false)}
                className="bg-gold-btn text-white text-center py-2 rounded-full font-outfit font-bold text-xs hover:bg-[#b5750d] transition-all"
              >
                Start Investing
              </Link>
            </div>
          </div>
        </>
      )}
    </nav>
  )
}