
import './firebase.js'
import './style.css'
import { generateStudyContent } from './ai.js'
import { marked } from 'marked'
import DOMPurify from 'dompurify'

document.querySelector('#app').innerHTML = `
  <header class="navbar">
    <a class="brand" href="#">
      <span class="brand-icon">✦</span>
      <span>NexaMind <span class="brand-ai">AI</span></span>
    </a>
    <span class="status"><span class="status-dot"></span> Your AI study companion</span>
  </header>

  <main class="container">
    <section class="welcome">
      <span class="eyebrow">LEARN SMARTER · GO FURTHER</span>
      <h1>Your ideas deserve<br><span>to become knowledge.</span></h1>
      <p>Turn your notes into clear explanations, useful summaries, quizzes and flashcards with NexaMind AI.</p>
    </section>

    <section class="workspace">
      <div class="section-heading">
        <div>
          <h2>Your learning workspace</h2>
          <p>Start with your notes or a topic you want to understand.</p>
        </div>
        <span class="offline-label">✦ Hybrid AI workspace</span>
      </div>

      <label for="studyInput">Your notes or study topic</label>
      <textarea id="studyInput" placeholder="Paste your class notes or enter a topic you want to understand..."></textarea>

      <div class="actions">
        <button class="action-button active" data-action="summarize">✧ Summarize</button>
        <button class="action-button" data-action="explain">◈ Explain</button>
        <button class="action-button" data-action="quiz">▤ Create quiz</button>
        <button class="action-button" data-action="flashcards">▣ Flashcards</button>
      </div>

      <button id="generateButton" class="generate-button">
        Generate with NexaMind <span>→</span>
      </button>

      <div id="result" class="result" aria-live="polite">
        <div class="result-icon">✦</div>
        <div>
          <h3>Your learning results will appear here</h3>
          <p>Enter some notes or a topic, then choose a learning tool above.</p>
        </div>
      </div>
    </section>

    <footer>
      <span>✦ NexaMind AI</span>
      <span>Designed to make learning easier.</span>
    </footer>
  </main>
`

let selectedAction = 'summarize'

const generateButton = document.querySelector('#generateButton')
const studyInput = document.querySelector('#studyInput')
const result = document.querySelector('#result')

document.querySelectorAll('.action-button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.action-button').forEach(item => {
      item.classList.remove('active')
    })

    button.classList.add('active')
    selectedAction = button.dataset.action
  })
})

generateButton.addEventListener('click', async () => {
  const notes = studyInput.value.trim()

  if (!notes) {
    result.innerHTML = `
      <div class="result-icon">!</div>
      <div>
        <h3>Add your notes first</h3>
        <p>Enter a topic or paste some study notes to continue.</p>
      </div>
    `
    return
  }

  generateButton.disabled = true
  generateButton.textContent = 'Generating...'

  result.innerHTML = `
    <div class="result-icon">✦</div>
    <div>
      <h3>Preparing your learning material...</h3>
      <p>NexaMind AI is processing your request.</p>
    </div>
  `

  try {
    const response = await generateStudyContent(
      selectedAction,
      notes,
      progress => {
        result.querySelector('p').textContent =
          `Preparing on-device AI model: ${progress}%`
      }
    )

    const heading = {
      summarize: 'Your summary',
      explain: 'Your explanation',
      quiz: 'Your practice quiz',
      flashcards: 'Your flashcards'
    }

    const output = document.createElement('div')
    output.className = 'ai-response'

const markdown = response.text
  .replace(/\\+([*_`#])/g, '$1')
  .replace(/[ \t]+(?=#{1,6}\s)/g, '\n\n')
  .replace(/[ \t]+(?=(?:[-*+]|\d+\.)\s)/g, '\n')

output.innerHTML = DOMPurify.sanitize(
  marked.parse(markdown)
)

    result.innerHTML = `
      <div class="result-icon">✦</div>
      <div>
        <h3>${heading[selectedAction] || 'Your learning results'}</h3>
        <p>Generated successfully. Inference source: ${response.source}</p>
      </div>
    `

    result.appendChild(output)

  } catch (error) {
    console.error('NexaMind AI error:', error)

    result.innerHTML = `
      <div class="result-icon">!</div>
      <div>
        <h3>AI generation failed</h3>
        <p>${error.message || 'Something went wrong. Please check your connection and Firebase configuration.'}</p>
      </div>
    `
  } finally {
    generateButton.disabled = false
    generateButton.innerHTML = 'Generate with NexaMind <span>→</span>'
  }
})
