// InteractiveDemo.jsx — Kanban Board Demo
// This is the interactive section of the page.
// Users can click any task card to move it to the next column.
//
// STATE EXPLANATION:
// - tasks is an array of task objects, each with an id, name, tag, and status.
// - status can be: 'todo', 'inprog', or 'done'
// - When a card is clicked, we update that task's status in the array.
// - React re-renders the board automatically because state changed.

import { useState } from 'react'
import { MousePointer2 } from 'lucide-react'

// Initial task data — status determines which column each task starts in
const initialTasks = [
  { id: 1, name: 'Set up project workspace',   tag: 'Setup',    tagClass: 'dev',    status: 'done'  },
  { id: 2, name: 'Define sprint goals',         tag: 'Planning', tagClass: 'review', status: 'done'  },
  { id: 3, name: 'Design new onboarding flow',  tag: 'Design',   tagClass: 'design', status: 'inprog'},
  { id: 4, name: 'Build component library',     tag: 'Dev',      tagClass: 'dev',    status: 'inprog'},
  { id: 5, name: 'Write API documentation',     tag: 'Docs',     tagClass: 'review', status: 'todo'  },
  { id: 6, name: 'Prepare launch checklist',    tag: 'Planning', tagClass: 'review', status: 'todo'  },
  { id: 7, name: 'Conduct user interviews',     tag: 'Research', tagClass: 'design', status: 'todo'  },
]

// The three column definitions
const columns = [
  { id: 'todo',   label: 'To Do',       dotClass: 'todo'   },
  { id: 'inprog', label: 'In Progress', dotClass: 'inprog' },
  { id: 'done',   label: 'Done',        dotClass: 'done'   },
]

// Status progression: clicking moves task to next status
const nextStatus = {
  todo:   'inprog',
  inprog: 'done',
  done:   'todo',   // Wrap back to todo from done
}

// Labels for the move button based on current status
const moveLabel = {
  todo:   'Start →',
  inprog: 'Done →',
  done:   'Reopen',
}

export default function InteractiveDemo() {
  // useState stores the tasks array.
  // When we call setTasks(), React re-renders the component.
  const [tasks, setTasks] = useState(initialTasks)

  // This function is called when a user clicks a task card.
  // taskId — the id of the task to advance.
  function advanceTask(taskId) {
    // .map() loops through all tasks and returns a new array.
    // We only change the task that was clicked (matching id).
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, status: nextStatus[task.status] } // Spread copies all fields, then override status
          : task // Return all other tasks unchanged
      )
    )
  }

  // Filter tasks by column status for rendering
  const tasksByStatus = (status) => tasks.filter(t => t.status === status)

  return (
    <section className="section" id="demo" aria-label="Interactive demo section">
      <div className="container">

        {/* Section header */}
        <div className="section-header">
          <div className="section-label">Try It</div>
          <h2 className="section-title">See FlowPilot in action.</h2>
          <p className="section-sub">
            Click any task card to move it to the next stage.
            This is exactly how the real product works.
          </p>
        </div>

        <div className="demo-wrapper">

          {/* Hint text */}
          <div className="demo-hint" aria-live="polite">
            <span className="demo-hint-dot" aria-hidden="true" />
            <MousePointer2 size={14} aria-hidden="true" />
            Click a task card to advance its status
          </div>

          {/* Kanban board */}
          <div className="kanban" role="region" aria-label="Kanban task board">
            {columns.map(col => {
              const colTasks = tasksByStatus(col.id)
              return (
                <div
                  key={col.id}
                  className={`kanban-col ${col.id === 'done' ? 'done-col' : ''}`}
                  aria-label={`${col.label} column`}
                >
                  {/* Column header */}
                  <div className="kanban-col-header">
                    <div className="kanban-col-title">
                      <span className={`kanban-col-dot ${col.dotClass}`} aria-hidden="true" />
                      {col.label}
                    </div>
                    <span className="kanban-col-count" aria-label={`${colTasks.length} tasks`}>
                      {colTasks.length}
                    </span>
                  </div>

                  {/* Task cards in this column */}
                  {colTasks.map(task => (
                    <button
                      key={task.id}
                      className="kanban-card"
                      onClick={() => advanceTask(task.id)}
                      aria-label={`Move task "${task.name}" to ${nextStatus[task.status] === 'inprog' ? 'In Progress' : nextStatus[task.status] === 'done' ? 'Done' : 'To Do'}`}
                    >
                      <div className="kanban-card-name">{task.name}</div>
                      <div className="kanban-card-footer">
                        <span className={`kanban-card-tag pp-tag ${task.tagClass}`}>
                          {task.tag}
                        </span>
                        <span className="kanban-card-arrow">
                          {moveLabel[task.status]}
                        </span>
                      </div>
                    </button>
                  ))}

                  {/* Empty state when column has no tasks */}
                  {colTasks.length === 0 && (
                    <div style={{
                      textAlign: 'center', padding: '32px 16px',
                      color: 'var(--text-3)', fontSize: '0.78rem'
                    }}>
                      No tasks here
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Reset button */}
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button
              className="btn-secondary btn-sm"
              onClick={() => setTasks(initialTasks)}
              aria-label="Reset demo to initial state"
            >
              ↺ Reset Demo
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
