// ProductPreview.jsx — Full Dashboard Mockup Section
// Shows a realistic app UI so visitors understand what FlowPilot looks like.
// Built entirely with CSS + JSX — no screenshots or images needed.

import {
  LayoutDashboard, CheckSquare, FolderOpen,
  Users, Bell, Settings, Search, Plus,
  BarChart2, Calendar, ChevronRight
} from 'lucide-react'

export default function ProductPreview() {
  return (
    <section className="section product-preview" id="product-preview" aria-label="Product dashboard preview">
      <div className="container">

        {/* Section header */}
        <div className="section-header">
          <div className="section-label">
            <LayoutDashboard size={12} aria-hidden="true" />
            Product Preview
          </div>
          <h2 className="section-title">One workspace. Everything visible.</h2>
          <p className="section-sub">
            See how FlowPilot organizes tasks, tracks project progress,
            and keeps your team aligned — all from a single screen.
          </p>
        </div>

        {/* ── Dashboard Frame ────────────────────────────────── */}
        <div className="product-preview-frame" role="img" aria-label="FlowPilot dashboard screenshot">

          {/* Browser Chrome (title bar) */}
          <div className="pp-titlebar" aria-hidden="true">
            <span className="pp-dot r" />
            <span className="pp-dot y" />
            <span className="pp-dot g" />
            <div className="pp-tab-bar">
              <span className="pp-tab active">My Workspace</span>
              <span className="pp-tab">Projects</span>
              <span className="pp-tab">Team</span>
            </div>
            <div className="pp-url-bar">
              <span className="pp-lock">🔒</span>
              app.flowpilot.io / workspace
            </div>
          </div>

          {/* ── Dashboard Body ────────────────────────────────── */}
          <div className="pp-dashboard">

            {/* Left Sidebar */}
            <aside className="pp-sidebar" aria-label="Dashboard sidebar">
              <div className="pp-sidebar-logo">
                <div className="pp-sidebar-icon">⚡</div>
                FlowPilot
              </div>

              <div className="pp-sidebar-section">Workspace</div>
              <SidebarItem icon={<LayoutDashboard size={14} />} label="Dashboard" active />
              <SidebarItem icon={<CheckSquare size={14} />}    label="My Tasks"   badge="7" />
              <SidebarItem icon={<FolderOpen size={14} />}     label="Projects" />
              <SidebarItem icon={<Calendar size={14} />}       label="Timeline" />

              <div className="pp-sidebar-section">Team</div>
              <SidebarItem icon={<Users size={14} />}          label="Members" />
              <SidebarItem icon={<BarChart2 size={14} />}      label="Reports" />

              <div className="pp-sidebar-section">Settings</div>
              <SidebarItem icon={<Settings size={14} />}       label="Preferences" />
            </aside>

            {/* Main Content */}
            <main className="pp-main" aria-label="Dashboard main content">

              {/* Top bar */}
              <div className="pp-main-header">
                <div>
                  <div className="pp-main-title">Good morning, Alex ☀️</div>
                  <div className="pp-main-sub">Here's what needs your attention today.</div>
                </div>
                <div className="pp-header-actions">
                  <button className="pp-btn outline" aria-label="Search">
                    <Search size={13} /> Search
                  </button>
                  <button className="pp-btn solid" aria-label="New task">
                    <Plus size={13} /> New Task
                  </button>
                </div>
              </div>

              {/* Stats Row */}
              <div className="pp-stats" role="list" aria-label="Overview statistics">
                <StatCard label="Open Tasks"        value="12" delta="+3 this week" />
                <StatCard label="In Progress"        value="4"  delta="on track" />
                <StatCard label="Completed Today"    value="3"  delta="great momentum" />
                <StatCard label="Team Members"       value="5"  delta="all active" />
              </div>

              {/* Tasks + Activity columns */}
              <div className="pp-content">

                {/* Task List */}
                <section className="pp-tasks-panel" aria-label="Task list">
                  <div className="pp-panel-title">Active Tasks</div>

                  <TaskItem
                    name="Redesign onboarding flow"
                    meta="Due tomorrow · Design Sprint"
                    tag="design"  tagLabel="Design"
                    priority="high"  status="prog"
                  />
                  <TaskItem
                    name="Review API integration docs"
                    meta="Due Friday · Backend"
                    tag="dev"     tagLabel="Dev"
                    priority="med"   status="todo"
                  />
                  <TaskItem
                    name="Write Q3 retrospective notes"
                    meta="Completed today"
                    tag="review"  tagLabel="Review"
                    priority="low"   status="done"
                    isDone
                  />
                  <TaskItem
                    name="Prepare team standup agenda"
                    meta="Due today · Team"
                    tag="review"  tagLabel="Team"
                    priority="med"   status="prog"
                  />
                  <TaskItem
                    name="Update project README"
                    meta="No due date · Docs"
                    tag="dev"     tagLabel="Docs"
                    priority="low"   status="todo"
                  />
                </section>

                {/* Right Activity Panel */}
                <aside className="pp-activity-panel" aria-label="Project overview">
                  <div className="pp-panel-title">Projects</div>

                  <ProjectCard
                    name="Website Redesign"
                    sub="6 tasks remaining"
                    pct={72}
                    due="Sep 15"
                    color="#6366f1"
                  />
                  <ProjectCard
                    name="Mobile App MVP"
                    sub="12 tasks remaining"
                    pct={38}
                    due="Oct 1"
                    color="#22c55e"
                  />
                  <ProjectCard
                    name="API Documentation"
                    sub="3 tasks remaining"
                    pct={88}
                    due="Aug 25"
                    color="#f59e0b"
                  />
                </aside>
              </div>
            </main>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Sub-Components (only used inside ProductPreview) ──────── */

function SidebarItem({ icon, label, active, badge }) {
  return (
    <div className={`pp-sidebar-item ${active ? 'active' : ''}`} role="menuitem">
      {icon}
      <span>{label}</span>
      {badge && <span className="pp-sidebar-badge">{badge}</span>}
    </div>
  )
}

function StatCard({ label, value, delta }) {
  return (
    <div className="pp-stat" role="listitem">
      <div className="pp-stat-label">{label}</div>
      <div className="pp-stat-value">{value}</div>
      <div className="pp-stat-delta">{delta}</div>
    </div>
  )
}

function TaskItem({ name, meta, tag, tagLabel, priority, status, isDone }) {
  const checkClass = status === 'done' ? 'done' : status === 'prog' ? 'prog' : ''
  return (
    <div className="pp-task-item">
      <div className={`pp-task-cb ${checkClass}`} aria-hidden="true">
        {isDone && '✓'}
      </div>
      <div className="pp-task-info">
        <div className={`pp-task-name ${isDone ? 'done' : ''}`}>{name}</div>
        <div className="pp-task-meta">{meta}</div>
      </div>
      <div className="pp-task-tags">
        <span className={`pp-tag ${tag}`}>{tagLabel}</span>
        <span className={`pp-priority ${priority}`}>{priority}</span>
      </div>
    </div>
  )
}

function ProjectCard({ name, sub, pct, due, color }) {
  return (
    <div className="pp-project-card">
      <div className="pp-project-name">{name}</div>
      <div className="pp-project-sub">{sub}</div>
      <div className="pp-project-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="pp-project-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <div className="pp-project-footer">
        <span className="pp-project-pct" style={{ color }}>{pct}% complete</span>
        <span className="pp-project-due">Due {due}</span>
      </div>
    </div>
  )
}
