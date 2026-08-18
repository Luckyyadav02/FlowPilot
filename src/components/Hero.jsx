// Hero.jsx — Landing Page Hero Section
// The first thing visitors see. Contains:
// - Headline, tagline, CTAs
// - A mini dashboard preview (built with CSS, no images)

import { ArrowRight, PlayCircle, CheckCircle } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home" aria-label="Hero section">
      <div className="container">
        <div className="hero-grid">

          {/* ── Left: Text Content ──────────────────────────── */}
          <div className="hero-text">

            {/* Small badge above headline */}
            <div className="hero-badge">
              <span className="badge">
                <span className="badge-dot" aria-hidden="true" />
                Workflow Platform for Small Teams
              </span>
            </div>

            {/* Main headline — h1 is used once per page for SEO */}
            <h1 className="hero-headline">
              Your work has a flow.<br />
              Now give it a{' '}
              <span className="highlight">home.</span>
            </h1>

            {/* Supporting text explaining the product value */}
            <p className="hero-sub">
              FlowPilot brings tasks, priorities, and progress into one
              focused workspace — so your team always knows what matters next.
            </p>

            {/* CTA Buttons */}
            <div className="hero-ctas">
              <a href="#demo" className="btn-primary">
                Start Building
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#product-preview" className="btn-secondary">
                <PlayCircle size={16} aria-hidden="true" />
                See How It Works
              </a>
            </div>

            {/* Honest trust indicators — no fake numbers */}
            <div className="hero-trust" aria-label="Product highlights">
              <CheckCircle size={13} color="var(--green)" aria-hidden="true" />
              <span>No credit card required</span>
              <span className="hero-trust-dot" aria-hidden="true" />
              <span>Free to get started</span>
              <span className="hero-trust-dot" aria-hidden="true" />
              <span>Works on any device</span>
            </div>
          </div>

          {/* ── Right: Mini Dashboard Preview ───────────────── */}
          <div className="hero-visual" aria-label="Product preview" role="img">
            <div className="mini-dashboard">

              {/* Browser-like title bar with traffic lights */}
              <div className="md-titlebar" aria-hidden="true">
                <span className="md-dot red" />
                <span className="md-dot yellow" />
                <span className="md-dot green" />
                <span className="md-title">flowpilot.app / workspace</span>
              </div>

              {/* Workspace header */}
              <div className="md-header">
                <div className="md-workspace">
                  <div className="md-ws-icon">⚡</div>
                  <div>
                    <div className="md-ws-name">Design Sprint Q3</div>
                    <div className="md-ws-sub">5 tasks · 2 in progress</div>
                  </div>
                </div>
                <div className="md-avatars" aria-label="Team members">
                  <div className="md-av" style={{ background: '#6366f1' }} title="Alex">A</div>
                  <div className="md-av" style={{ background: '#22c55e' }} title="Sam">S</div>
                  <div className="md-av" style={{ background: '#f59e0b' }} title="Maya">M</div>
                </div>
              </div>

              <div className="md-body">
                {/* Sprint progress bar */}
                <div className="md-progress-block">
                  <div className="md-progress-row">
                    <span className="md-progress-label">Sprint Progress</span>
                    <span className="md-progress-pct">68%</span>
                  </div>
                  <div className="md-bar" role="progressbar" aria-valuenow={68} aria-valuemin={0} aria-valuemax={100}>
                    <div className="md-bar-fill" style={{ width: '68%' }} />
                  </div>
                </div>

                {/* Task list */}
                <div className="md-tasks-title">Today's Tasks</div>

                <TaskRow done  name="Set up design system"       priority="low" />
                <TaskRow done  name="Create component library"   priority="med" />
                <TaskRow prog  name="Build landing page hero"    priority="high" />
                <TaskRow       name="Write documentation"        priority="low" />
                <TaskRow       name="User testing session"       priority="high" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

// ── Helper: TaskRow ─────────────────────────────────────────────
// A small sub-component only used inside Hero.
// done = completed (green check), prog = in progress (dashed ring)
function TaskRow({ done, prog, name, priority }) {
  return (
    <div className="md-task">
      <div className={`md-check ${done ? 'done' : prog ? 'active' : ''}`} aria-hidden="true">
        {done && '✓'}
      </div>
      <span className={`md-task-name ${done ? 'done' : ''}`}>{name}</span>
      <span className={`md-prio ${priority}`}>{priority}</span>
    </div>
  )
}
