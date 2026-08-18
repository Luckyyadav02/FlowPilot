// Navbar.jsx — Top Navigation Bar
// Handles: logo, desktop nav links, mobile hamburger menu,
//          dark mode toggle, scroll shadow effect.

import { useState, useEffect } from 'react'
import { Zap, Menu, X, Sun, Moon } from 'lucide-react'

// This component receives darkMode (boolean) and setDarkMode (function) as props.
// Props are like arguments passed from parent (App.jsx) to child (Navbar).
export default function Navbar({ darkMode, setDarkMode }) {
  // isOpen tracks whether the mobile menu is showing
  const [isOpen, setIsOpen] = useState(false)
  // scrolled tracks whether user has scrolled down (to add background blur)
  const [scrolled, setScrolled] = useState(false)

  // Listen for scroll events to add/remove the frosted glass effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Navigation links array — easier to maintain than hardcoding each <a> tag
  const navLinks = [
    { label: 'Product',  href: '#product-preview' },
    { label: 'Features', href: '#features' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'Pricing',  href: '#pricing' },
  ]

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} role="banner">
      <div className="container navbar-inner">

        {/* ── Logo ──────────────────────────────────────────── */}
        <a href="#" className="navbar-logo" aria-label="FlowPilot home">
          <div className="logo-icon" aria-hidden="true">
            <Zap size={16} strokeWidth={2.5} />
          </div>
          FlowPilot
        </a>

        {/* ── Desktop Navigation Links ──────────────────────── */}
        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map(link => (
            <a key={link.label} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* ── Desktop Right Actions ─────────────────────────── */}
        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a href="#" className="nav-link">Login</a>
          <a href="#" className="btn-primary btn-sm">Get Started</a>
        </div>

        {/* ── Mobile Controls ───────────────────────────────── */}
        <div className="navbar-mobile-controls">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="hamburger"
            onClick={() => setIsOpen(prev => !prev)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {/* Show X when open, hamburger when closed */}
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown Menu ──────────────────────────────── */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${isOpen ? 'open' : ''}`}
        aria-hidden={!isOpen}
      >
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setIsOpen(false)} // Close menu on link click
            >
              {link.label}
            </a>
          ))}
          <div className="mobile-nav-divider" />
          <a href="#" className="mobile-nav-link" onClick={() => setIsOpen(false)}>
            Login
          </a>
          <a href="#" className="btn-primary mobile-cta" onClick={() => setIsOpen(false)}>
            Get Started
          </a>
        </nav>
      </div>
    </header>
  )
}
