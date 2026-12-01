import { examples } from '../data/examples.js'

function ExampleQuestions({ onSelectExample }) {
  return (
    <section className="section" aria-labelledby="examples-heading">
      <h2 id="examples-heading">Example Questions</h2>
      <div className="example-grid">
        {examples.map((example) => (
          <button
            key={example.id}
            type="button"
            className="btn btn-secondary example-btn"
            onClick={() => onSelectExample(example.question)}
          >
            <span className="example-category">{example.category}</span>
            <span className="example-question">{example.question}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default ExampleQuestions
