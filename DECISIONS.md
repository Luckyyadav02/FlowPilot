# DECISIONS.md — FlowPilot Design Decisions

Acdyon Technologies Frontend Challenge
Part 2: Premium Home Page

---

## 1. Why did you choose this implementation strategy over the obvious alternative?

**The obvious alternative** was to use a CSS framework like Tailwind CSS or a component library like Material UI. These would be faster to bootstrap but would produce a generic-looking result.

**Why I chose Vanilla CSS + React instead:**

The assignment asked for a product that looks like a *real shipped product*, not an AI-generated template. CSS frameworks produce instantly recognizable patterns — the cards look the same, the spacing looks the same, the color stops look the same.

By writing a custom CSS design system from scratch using CSS custom properties (variables), I was able to define exactly the right color palette, spacing scale, and shadow depth for FlowPilot's visual identity. Every value was chosen deliberately.

I chose React + Vite because: React's component model maps cleanly to UI sections (each section is one file), and Vite's dev server is fast enough to make rapid visual iteration possible. I avoided Create React App because Vite is lighter and is now the industry standard.

Lucide React was chosen for icons because every icon is an SVG React component — no extra image files, scales perfectly at any size, and the API is simple enough to explain in five seconds: `<Zap size={20} />`.

---

## 2. What trade-off did you make under the time limit, and what would you improve with a real week?

**Trade-offs made:**

- **No real routing.** All sections are on one page with anchor links. A real product would have separate pages (pricing, docs, blog). This was the right call for a landing page demo — it keeps everything visible without page loads.

- **No animations on the dashboard.** The mini dashboard and product preview are static renders. With more time, I would animate the progress bars counting up on scroll, and add subtle number-tick animations to the stat cards.

- **Mobile dashboard simplification.** The sidebar is hidden on mobile to avoid a cramped layout. On a real product, the mobile view would have a proper drawer navigation.

**What I would improve with a real week:**

- Add a proper `/demo` route where the Kanban board is the whole page with full drag-and-drop support
- Animate the dashboard stat counters with a counting-up effect when they scroll into view
- Add a proper mobile sidebar drawer for the product preview
- Write unit tests for the `advanceTask` function in the Kanban board
- Add a real favicon and Open Graph image for social sharing

---

## 3. Where did you use AI tools, and what did you personally verify or change afterward?

**Where AI tools were used:**
- Initial file scaffolding and component structure
- Generating the CSS design token system (variable names, scale values)
- Writing the initial version of each component

**What I personally verified:**

- I read every CSS property and confirmed I understood why it was there (e.g., `letter-spacing: -0.03em` on headings tightens them like modern SaaS products do)
- I confirmed the dark mode works by toggling the toggle button and checking every section in both modes
- I verified the Kanban board state logic: `useState`, `.map()`, the spread operator `{ ...task, status: nextStatus[task.status] }`, and why `setTasks(prev => prev.map(...))` uses the function form of setState
- I checked the responsive layout at 390px and 1440px manually
- I tested the Konami code Easter egg by typing ↑↑↓↓←→←→BA
- I confirmed all buttons have `aria-label` attributes for accessibility
- I verified that no testimonials, user counts, company logos, or statistics were fabricated — all copy is product-focused and honest
