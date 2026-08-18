// ProblemSolution.jsx — Problem → Solution Section
// Shows 3 common pain points, then explains how FlowPilot solves them.
// Uses a scroll-reveal animation via useEffect + IntersectionObserver.

import { useEffect, useRef } from 'react'
import {
  Layers, AlertTriangle, GitBranch,
  CheckCircle, Target, LayoutGrid,
  ArrowRight
} from 'lucide-react'

// Data arrays — putting content in arrays keeps JSX clean and easy to update
const problems = [
  {
    icon: <Layers size={18} />,
    title: 'Too many tools',
    desc: 'Tasks live in emails, notes apps, and spreadsheets. Switching between them kills focus and wastes time.'
  },
  {
    icon: <AlertTriangle size={18} />,
    title: 'Unclear priorities',
    desc: "Everything feels urgent. Without a clear system, it's hard to know which task actually matters most today."
  },
  {
    icon: <GitBranch size={18} />,
    title: 'Scattered projects',
    desc: 'Project context gets lost across chats and documents. New team members have no idea where to start.'
  }
]

const solutions = [
  {
    icon: <LayoutGrid size={18} />,
    title: 'One unified workspace',
    desc: 'All tasks, projects, and context live in one place. Open FlowPilot and immediately see what needs doing.'
  },
  {
    icon: <Target size={18} />,
    title: 'Built-in priority system',
    desc: 'Mark tasks as High, Medium, or Low. FlowPilot surfaces what matters most so you never have to guess.'
  },
  {
    icon: <CheckCircle size={18} />,
    title: 'Persistent project context',
    desc: 'Every task belongs to a project. Progress, notes, and history stay attached — no more lost context.'
  }
]

export default function ProblemSolution() {
  // useRef gives us a reference to the DOM element so we can observe it
  const sectionRef = useRef(null)

  useEffect(() => {
    // IntersectionObserver watches when elements enter the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Add 'visible' class — CSS then fades the element in
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 } // Trigger when 15% of element is visible
    )

    // Observe all .reveal elements inside this section
    const reveals = sectionRef.current?.querySelectorAll('.reveal')
    reveals?.forEach(el => observer.observe(el))

    // Cleanup: stop observing when component unmounts
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className="section problem-solution"
      id="problem-solution"
      aria-label="Problem and solution section"
      ref={sectionRef}
    >
      <div className="container">

        {/* Section header */}
        <div className="section-header reveal">
          <div className="section-label">Why FlowPilot</div>
          <h2 className="section-title">Stop juggling. Start flowing.</h2>
          <p className="section-sub">
            Most teams don't have a productivity problem.
            They have a clarity problem.
          </p>
        </div>

        {/* Two-column layout: Problems | Solutions */}
        <div className="ps-grid">

          {/* ── Before Column ──────────────────────────────── */}
          <div>
            <div className="ps-col-title before reveal">
              ✕ Without FlowPilot
            </div>
            {problems.map((item, i) => (
              <div
                key={item.title}
                className={`ps-card before reveal reveal-d${i + 1}`}
              >
                <div className="ps-card-icon before" aria-hidden="true">
                  {item.icon}
                </div>
                <div>
                  <div className="ps-card-title">{item.title}</div>
                  <p className="ps-card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ── Arrow Divider ───────────────────────────────── */}
          <div className="ps-divider reveal" aria-hidden="true">
            <div className="ps-arrow">
              <ArrowRight size={22} />
            </div>
          </div>

          {/* ── After Column ───────────────────────────────── */}
          <div>
            <div className="ps-col-title after reveal">
              ✓ With FlowPilot
            </div>
            {solutions.map((item, i) => (
              <div
                key={item.title}
                className={`ps-card after reveal reveal-d${i + 1}`}
              >
                <div className="ps-card-icon after" aria-hidden="true">
                  {item.icon}
                </div>
                <div>
                  <div className="ps-card-title">{item.title}</div>
                  <p className="ps-card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
