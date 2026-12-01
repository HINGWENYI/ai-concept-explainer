import { useEffect, useRef, useState } from 'react'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import ExampleQuestions from './components/ExampleQuestions.jsx'
import AskQuestion from './components/AskQuestion.jsx'
import Footnotes from './components/Footnotes.jsx'
import { findAnswer } from './data/examples.js'

function scrollToAsk() {
  const target = document.getElementById('ask')
  if (!target) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
}

function App() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)
  const loadingRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (loadingRef.current) clearTimeout(loadingRef.current)
    }
  }, [])

  function handleSelectExample(text) {
    setQuestion(text)
    setAnswer(null)
    setCopied(false)
    scrollToAsk()
    requestAnimationFrame(() => {
      document.getElementById('question-input')?.focus({ preventScroll: true })
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = question.trim()
    if (!trimmed || isLoading) return

    setCopied(false)
    setIsLoading(true)
    setAnswer(null)

    if (loadingRef.current) clearTimeout(loadingRef.current)
    loadingRef.current = window.setTimeout(() => {
      setAnswer(findAnswer(trimmed))
      setIsLoading(false)
    }, 800)
  }

  async function handleCopy() {
    if (!answer) return
    try {
      await navigator.clipboard.writeText(answer)
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  function handleClear() {
    setQuestion('')
    setAnswer(null)
    setCopied(false)
  }

  return (
    <>
      <main id="top">
        <Hero />
        <HowItWorks />
        <ExampleQuestions onSelectExample={handleSelectExample} />
        <AskQuestion
          question={question}
          setQuestion={setQuestion}
          answer={answer}
          isLoading={isLoading}
          copied={copied}
          onSubmit={handleSubmit}
          onCopy={handleCopy}
          onClear={handleClear}
        />
      </main>
      <Footnotes />
    </>
  )
}

export default App
