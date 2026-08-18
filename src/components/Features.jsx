// Features.jsx — Product Features Grid
// Shows 6 feature cards with icons, titles, and descriptions.
// Includes scroll-reveal animation.

import { useEffect, useRef } from 'react'
import {
  Layers, Zap, Eye, ListChecks, Users, TrendingUp
} from 'lucide-react'

// Features data — keeping content in an array makes the JSX clean.
// To add a new feature, just add one object here.
const features = [
  {
    icon: <Layers size={20} />,
    title: 'Focused Workspaces',
    desc: 'Organize your work into dedicated project spaces. Each workspace has its own task list, context, and team view — no overlap, no noise.'
  },
  {
    icon: <Zap size={20} />,
    title: 'Smart Priorities',
    desc: 'Assign High, Medium, or Low priority to every task. FlowPilot automatically surfaces your most critical work at the top of your day.'
  },
  {
    icon: <Eye size={20} />,
    title: 'Project Overview',
    desc: 'See every project\'s progress at a glance. Progress bars, task counts, and due dates tell the full story without needing a status meeting.'
  },
  {
    icon: <ListChecks size={20} />,
    title: 'Task Organization',
    desc: 'Create, assign, and tag tasks in seconds. Add context, set deadlines, and move tasks through stages — from idea to complete.'
  },
  {
    icon: <Users size={20} />,
    title: 'Team Visibility',
    desc: 'Every team member can see who is working on what. No more asking "what are you working on?" — the answer is always visible.'
  },
  {
    icon: <TrendingUp size={20} />,
    title: 'Progress Tracking',
    desc: 'Visual progress bars and completion indicators show how far you\'ve come. Keep momentum going with clear, honest tracking.'
  }
]

export default function Features() {
  const sectionRef = useRef(null)

  // Same scroll-reveal pattern as ProblemSolution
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
      className="section"
      id="features"
      aria-label="Features section"
      ref={sectionRef}
    >
      <div className="container">

        {/* Section header */}
        <div className="section-header reveal">
          <div className="section-label">Features</div>
          <h2 className="section-title">Everything your team needs.</h2>
          <p className="section-sub">
            Simple enough to start in minutes.
            Powerful enough to run your whole workflow.
          </p>
        </div>

        {/* Feature cards grid — 3 columns on desktop, 2 on tablet, 1 on mobile */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className={`feature-card reveal reveal-d${(index % 3) + 1}`}
            >
              {/* Icon */}
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="feature-title">{feature.title}</h3>

              {/* Description */}
              <p className="feature-desc">{feature.desc}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
