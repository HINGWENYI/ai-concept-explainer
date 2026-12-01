const GITHUB_URL = 'https://github.com/HINGWENYI/ai-concept-explainer'

function Footnotes() {
  return (
    <footer className="footnotes" role="contentinfo">
      <hr className="divider" />
      <p>
        <strong>Disclaimer:</strong> Answers are simulated examples for
        demonstration. No live AI model is connected in this version.
      </p>
      <p>Built for learning purposes. No data is collected or stored.</p>
      <p className="footnotes-links">
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          View source on GitHub
        </a>
        <span aria-hidden="true"> · </span>
        <a href="#top">Back to top</a>
      </p>
    </footer>
  )
}

export default Footnotes
