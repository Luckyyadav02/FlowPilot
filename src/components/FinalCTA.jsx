// FinalCTA.jsx — Closing Call-to-Action Section
// The last section before the footer.
// Should leave a strong impression and prompt sign-up.

import { ArrowRight, Zap } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="final-cta" id="pricing" aria-label="Get started section">
      <div className="container">
        <div className="final-cta-content">

          {/* Icon */}
          <div style={{
            width: '56px', height: '56px',
            background: 'var(--accent)',
            borderRadius: 'var(--r-lg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff',
            margin: '0 auto 24px',
            boxShadow: 'var(--accent-glow)'
          }} aria-hidden="true">
            <Zap size={24} strokeWidth={2.5} />
          </div>

          {/* Headline */}
          <h2 className="cta-headline">
            Make the next task obvious.
          </h2>

          {/* Supporting copy */}
          <p className="cta-sub">
            Bring your work into focus and keep momentum moving.
            No complicated setup — just a clearer way to work.
          </p>

          {/* CTA Buttons */}
          <div className="cta-actions">
            <a href="#" className="btn-primary">
              Start Building
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#demo" className="btn-secondary">
              Try the Demo
            </a>
          </div>

          {/* Honest note — no fake pricing or fake free trial claims */}
          <p className="cta-note">
            No account required to try the demo above.
          </p>

        </div>
      </div>
    </section>
  )
}
