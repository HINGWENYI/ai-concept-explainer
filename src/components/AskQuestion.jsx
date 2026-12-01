function renderInline(text, keyPrefix) {
  const nodes = []
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*)/g
  let lastIndex = 0
  let match
  let key = 0

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const token = match[0]
    if (token.startsWith('`')) {
      nodes.push(
        <code key={`${keyPrefix}-c-${key}`}>{token.slice(1, -1)}</code>,
      )
    } else {
      nodes.push(
        <strong key={`${keyPrefix}-b-${key}`}>{token.slice(2, -2)}</strong>,
      )
    }
    key += 1
    lastIndex = pattern.lastIndex
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }

  return nodes
}

export function renderAnswer(raw) {
  const lines = raw.split('\n')
  const blocks = []
  let paragraph = []
  let list = []
  let code = null

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      const text = paragraph.join(' ')
      blocks.push(
        <p key={`p-${blocks.length}`}>{renderInline(text, `p${blocks.length}`)}</p>,
      )
      paragraph = []
    }
  }

  const flushList = () => {
    if (list.length > 0) {
      blocks.push(
        <ul key={`ul-${blocks.length}`}>
          {list.map((item, index) => (
            <li key={index}>{renderInline(item, `li${blocks.length}-${index}`)}</li>
          ))}
        </ul>,
      )
      list = []
    }
  }

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      if (code === null) {
        flushParagraph()
        flushList()
        code = []
      } else {
        blocks.push(
          <pre key={`pre-${blocks.length}`}>
            <code>{code.join('\n')}</code>
          </pre>,
        )
        code = null
      }
      continue
    }

    if (code !== null) {
      code.push(line)
      continue
    }

    const trimmed = line.trim()

    if (trimmed === '') {
      flushParagraph()
      flushList()
      continue
    }

    if (trimmed.startsWith('- ')) {
      flushParagraph()
      list.push(trimmed.slice(2))
      continue
    }

    if (trimmed.startsWith('### ')) {
      flushParagraph()
      flushList()
      blocks.push(
        <h4 key={`h-${blocks.length}`}>{renderInline(trimmed.slice(4), `h${blocks.length}`)}</h4>,
      )
      continue
    }

    if (trimmed.startsWith('## ')) {
      flushParagraph()
      flushList()
      blocks.push(
        <h3 key={`h-${blocks.length}`}>{renderInline(trimmed.slice(3), `h${blocks.length}`)}</h3>,
      )
      continue
    }

    if (trimmed.startsWith('# ')) {
      flushParagraph()
      flushList()
      blocks.push(
        <h3 key={`h-${blocks.length}`}>{renderInline(trimmed.slice(2), `h${blocks.length}`)}</h3>,
      )
      continue
    }

    flushList()
    paragraph.push(trimmed)
  }

  flushParagraph()
  flushList()

  if (code !== null && code.length > 0) {
    blocks.push(
      <pre key={`pre-${blocks.length}`}>
        <code>{code.join('\n')}</code>
      </pre>,
    )
  }

  return blocks
}

function AskQuestion({
  question,
  setQuestion,
  answer,
  answerSource,
  isLoading,
  copied,
  onSubmit,
  onCopy,
  onClear,
}) {
  const canSubmit = question.trim().length > 0 && !isLoading

  return (
    <section id="ask" className="section" aria-labelledby="ask-heading">
      <h2 id="ask-heading">Ask a Question</h2>
      <form className="ask-form" onSubmit={onSubmit}>
        <label htmlFor="question-input">Your question</label>
        <textarea
          id="question-input"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="e.g., What is a black hole?"
          rows={6}
          required
          disabled={isLoading}
        />
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
            {isLoading ? 'Explaining…' : 'Get Explanation'}
          </button>
          {question.length > 0 && !isLoading && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClear}
            >
              Clear
            </button>
          )}
        </div>
      </form>

      {answer && (
        <div className="answer-panel" role="status" aria-live="polite">
          <div className="answer-head">
            <span className="answer-label">
              {answerSource === 'mock' ? 'Example response' : 'AI response'}
            </span>
            <button
              type="button"
              className="btn btn-secondary copy-btn"
              onClick={onCopy}
              aria-label="Copy answer"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="answer-content">{renderAnswer(answer)}</div>
        </div>
      )}
    </section>
  )
}

export default AskQuestion
