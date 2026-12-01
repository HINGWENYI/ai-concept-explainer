const steps = [
  {
    title: 'Ask',
    description: 'Type your science, coding, or math question in the input below.',
  },
  {
    title: 'Explain',
    description: 'Our AI breaks it down into clear steps with examples.',
  },
  {
    title: 'Understand',
    description: 'Read the answer, copy it, or ask a follow-up.',
  },
]

function HowItWorks() {
  return (
    <section className="section" aria-labelledby="how-it-works-heading">
      <h2 id="how-it-works-heading">How It Works</h2>
      <ol className="step-list">
        {steps.map((step, index) => (
          <li className="step-card" key={step.title}>
            <span className="step-number" aria-hidden="true">
              {index + 1}
            </span>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-description">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default HowItWorks
