// Workflow.jsx — 4-Step Workflow Timeline
// Shows: Plan → Prioritize → Execute → Review
// Includes scroll-reveal animation on each step.

import { useEffect, useRef } from 'react'
import { Map, Target, Rocket, BarChart2 } from 'lucide-react'

// The four workflow steps
const steps = [
  {
    number: '01',
    label: 'Step One',
    icon: <Map size={20} />,
    title: 'Plan',
    desc: 'Create a workspace for your project. Break goals down into clear, actionable tasks with deadlines and context.'
  },
  {
    number: '02',
    label: 'Step Two',
    icon: <Target size={20} />,
    title: 'Prioritize',
    desc: 'Tag every task as High, Medium, or Low priority. Your most important work rises to the top automatically.'
  },
  {
    number: '03',
    label: 'Step Three',
    icon: <Rocket size={20} />,
    title: 'Execute',
    desc: 'Work through your task list with total clarity. Move tasks to In Progress, then Done as you make progress.'
  },
  {
    number: '04',
    label: 'Step Four',
    icon: <BarChart2 size={20} />,
    title: 'Review',
    desc: 'See what you completed, what slipped, and what to carry forward. Improve your process sprint by sprint.'
  }
]

export default function Workflow() {
  const sectionRef = useRef(null)

  // Scroll-reveal: when a .reveal element enters viewport, add .visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )

    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className="section workflow"
      id="workflow"
      aria-label="Workflow section"
      ref={sectionRef}
    >
      <div className="container">

        {/* Section header */}
        <div className="section-header reveal">
          <div className="section-label">How It Works</div>
          <h2 className="section-title">A simple flow. Every time.</h2>
          <p className="section-sub">
            FlowPilot fits around how small teams already work — 
            it just makes each step clearer and more intentional.
          </p>
        </div>

        {/* 4-step timeline */}
        <div className="workflow-steps" role="list">
          {steps.map((step, index) => (
            <div
              key={step.title}
              // Each step has a staggered reveal delay
              className={`workflow-step active reveal reveal-d${index + 1}`}
              role="listitem"
            >
              {/* Step number circle */}
              <div className="workflow-step-num" aria-label={step.label}>
                {step.number}
              </div>

              {/* Step icon box */}
              <div className="workflow-step-icon" aria-hidden="true">
                {step.icon}
              </div>

              {/* Step label (small uppercase text) */}
              <div className="workflow-step-label">{step.label}</div>

              {/* Step title */}
              <h3 className="workflow-step-title">{step.title}</h3>

              {/* Step description */}
              <p className="workflow-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
