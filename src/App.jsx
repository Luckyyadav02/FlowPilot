// App.jsx — Root Component
// This is the top-level component. It:
// 1. Manages dark mode state
// 2. Passes dark mode controls to Navbar
// 3. Renders all page sections in order
// 4. Adds the Konami code Easter egg

import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductPreview from './components/ProductPreview'
import ProblemSolution from './components/ProblemSolution'
import Features from './components/Features'
import Workflow from './components/Workflow'
import InteractiveDemo from './components/InteractiveDemo'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import './index.css'

function App() {
  // useState(true) means dark mode is ON by default
  const [darkMode, setDarkMode] = useState(true)

  // useEffect runs whenever darkMode changes.
  // It sets a data-theme attribute on <html> element.
  // CSS reads [data-theme="dark"] to apply dark colors.
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light'
    )
  }, [darkMode])

  // ── Easter Egg: Konami Code ──────────────────────────────────
  // The Konami code is: ↑ ↑ ↓ ↓ ← → ← → B A
  // We track how many keys of the sequence the user has typed.
  useEffect(() => {
    const sequence = [
      'ArrowUp', 'ArrowUp',
      'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight',
      'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ]
    let index = 0

    function handleKeyDown(e) {
      // Check if the pressed key matches the next key in the sequence
      if (e.key === sequence[index]) {
        index++
        // If all keys matched, trigger the Easter egg!
        if (index === sequence.length) {
          document.body.classList.add('easter-egg')
          // Remove the effect after 4 seconds
          setTimeout(() => document.body.classList.remove('easter-egg'), 4000)
          index = 0 // Reset for next time
        }
      } else {
        index = 0 // Wrong key — start over
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    // Cleanup: remove listener when component unmounts
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, []) // Empty array = run only once when app loads

  return (
    <div className="app">
      {/* Navbar receives darkMode state and the function to change it */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main>
        <Hero />
        <ProductPreview />
        <ProblemSolution />
        <Features />
        <Workflow />
        <InteractiveDemo />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}

export default App
