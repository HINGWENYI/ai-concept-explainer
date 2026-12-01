export const examples = [
  {
    id: 1,
    question: 'What is a black hole?',
    category: 'Science',
    answer:
      'A black hole is a region of spacetime where gravity is so strong that nothing — not even light — can escape from it. It forms when a massive star collapses at the end of its life cycle. The boundary is called the **event horizon**. Inside, the laws of physics as we know them break down.',
  },
  {
    id: 2,
    question: 'How does a for loop work in Python?',
    category: 'Coding',
    answer:
      'A `for` loop in Python iterates over a sequence (list, tuple, string, `range`). Basic syntax:\n\n```python\nfor item in sequence:\n    # do something with item\n```\n\nExample:\n\n```python\nfor i in range(3):\n    print(i)\n# prints 0, 1, 2\n```\n\nUse `break` to exit early and `continue` to skip to the next iteration.',
  },
  {
    id: 3,
    question: 'What is the Pythagorean theorem?',
    category: 'Math',
    answer:
      'In a right triangle, the square of the hypotenuse (the side opposite the right angle) equals the sum of the squares of the other two sides:\n\n`a² + b² = c²`\n\nWhere `c` is the hypotenuse, and `a` and `b` are the other sides. Use it to find a missing side length when you know the other two.',
  },
  {
    id: 4,
    question: 'What is photosynthesis?',
    category: 'Science',
    answer:
      'Photosynthesis is how plants, algae, and some bacteria convert light energy into chemical energy. The overall equation is:\n\n`6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂`\n\nChlorophyll in chloroplasts captures light. The energy drives two stages: the light-dependent reactions (which make ATP and NADPH) and the Calvin cycle (which fixes CO₂ into glucose).',
  },
  {
    id: 5,
    question: 'What is a REST API?',
    category: 'Coding',
    answer:
      'REST (Representational State Transfer) is an architectural style for web APIs. Key principles:\n\n- **Resources** are identified by URLs, e.g. `/users/123`\n- **HTTP methods** map to actions: `GET` reads, `POST` creates, `PUT`/`PATCH` updates, `DELETE` removes\n- **Stateless** — each request contains all the information needed\n- **JSON** is typically used for request and response bodies\n- **Status codes** communicate the result: `200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`',
  },
  {
    id: 6,
    question: 'What is a derivative?',
    category: 'Math',
    answer:
      'A derivative measures how a function changes as its input changes — the instantaneous rate of change. It is written as `f\'(x)` or `df/dx`.\n\nGeometrically, it is the slope of the tangent line at a point.\n\nBasic rules:\n\n- Power rule: `d/dx xⁿ = n·xⁿ⁻¹`\n- Constant rule: `d/dx c = 0`\n- Sum rule: `d/dx [f(x) + g(x)] = f\'(x) + g\'(x)`\n\nExample: for `f(x) = x²`, the derivative is `f\'(x) = 2x`.',
  },
  {
    id: 7,
    question: 'How do vaccines work?',
    category: 'Science',
    answer:
      'Vaccines train the immune system to recognize a pathogen without causing disease. They introduce a harmless piece of it — a protein, an inactivated virus, or mRNA instructions. The immune system responds by making antibodies and memory cells. Later, if the real pathogen appears, the body mounts a faster, stronger defense.',
  },
  {
    id: 8,
    question: 'What is Big O notation?',
    category: 'Coding',
    answer:
      'Big O describes how an algorithm\'s runtime or memory grows as the input size grows — its worst-case growth rate. Common complexities:\n\n- `O(1)` — constant\n- `O(log n)` — logarithmic (e.g. binary search)\n- `O(n)` — linear (e.g. a simple loop)\n- `O(n log n)` — linearithmic (e.g. merge sort)\n- `O(n²)` — quadratic (e.g. nested loops)\n- `O(2ⁿ)` — exponential (e.g. naive recursion)\n\nDrop constants and lower terms: `3n² + 2n + 1` simplifies to `O(n²)`.',
  },
  {
    id: 9,
    question: 'What is a prime number?',
    category: 'Math',
    answer:
      'A prime number is an integer greater than 1 that has exactly two positive divisors: 1 and itself. Examples are 2, 3, 5, 7, 11, 13, 17, 19, and 23. 2 is the only even prime. There are infinitely many primes (Euclid\'s proof), and they are the building blocks of all integers (the Fundamental Theorem of Arithmetic).',
  },
]

export const fallbackAnswer =
  'This is an example response. In this version of the explainer there is no live AI connected yet — every answer you see is a pre-written demonstration. Try one of the example questions above to see a fully formatted explanation, or rephrase your question to match one of them.'

export function findAnswer(question) {
  const normalized = question.trim().toLowerCase()
  const match = examples.find((item) => item.question.toLowerCase() === normalized)
  return match ? match.answer : fallbackAnswer
}
