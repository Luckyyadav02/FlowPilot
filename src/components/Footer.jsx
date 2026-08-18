// Footer.jsx — Page Footer
// Contains: logo, tagline, navigation columns, copyright.
// No fake social links or fake company information.

import { Zap } from 'lucide-react'

// Footer link data organized by column
// Each column has a title and an array of link labels.
const footerCols = [
  {
    title: 'Product',
    links: ['Features', 'Workflow', 'Interactive Demo', 'Pricing', 'Changelog']
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Getting Started', 'Blog', 'Open Source']
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Contact', 'Privacy Policy', 'Terms of Service']
  }
]

export default function Footer() {
  const year = new Date().getFullYear() // Dynamically shows current year

  return (
    <footer className="footer" role="contentinfo" aria-label="Site footer">
      <div className="container">

        {/* ── Footer Grid ───────────────────────────────────── */}
        <div className="footer-grid">

          {/* Brand column */}
          <div>
            <div className="footer-brand-logo">
              <div className="logo-icon" aria-hidden="true">
                <Zap size={16} strokeWidth={2.5} />
              </div>
              FlowPilot
            </div>
            <p className="footer-tagline">
              Turn scattered work into one clear workflow. 
              Built for students, freelancers, and small teams.
            </p>
          </div>

          {/* Link columns — map over the array to render each column */}
          {footerCols.map(col => (
            <nav key={col.title} aria-label={`${col.title} links`}>
              <div className="footer-col-title">{col.title}</div>
              <ul className="footer-links">
                {col.links.map(link => (
                  <li key={link}>
                    {/* href="#" — placeholder links for a demo project */}
                    <a href="#" className="footer-link">{link}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

        </div>

        {/* ── Footer Bottom Bar ─────────────────────────────── */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {year} FlowPilot. Built for the Acdyon Technologies Frontend Challenge.
          </p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link">Privacy</a>
            <a href="#" className="footer-bottom-link">Terms</a>
            <a href="#" className="footer-bottom-link">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
