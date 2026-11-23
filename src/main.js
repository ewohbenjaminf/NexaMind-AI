
import './firebase.js'
import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="app-shell">

    <aside class="sidebar">
      <a class="brand" href="#">
        <span class="brand-icon">✦</span>
        <span>NexaNAS <span class="brand-ai">AI</span></span>
      </a>

      <div class="sidebar-label">WORKSPACE</div>

      <nav class="sidebar-nav">
        <button class="nav-item active" data-nav="Overview">
          <span class="nav-icon">⌂</span>
          <span>Overview</span>
        </button>

        <button class="nav-item" data-nav="Documents">
          <span class="nav-icon">▤</span>
          <span>Documents</span>
        </button>

        <button class="nav-item" data-nav="AI Search">
          <span class="nav-icon">⌕</span>
          <span>AI Search</span>
        </button>

        <button class="nav-item" data-nav="Knowledge">
          <span class="nav-icon">◇</span>
          <span>Knowledge</span>
        </button>

        <button class="nav-item" data-nav="Activity">
          <span class="nav-icon">◷</span>
          <span>Activity</span>
        </button>
      </nav>

      <div class="sidebar-bottom">
        <div class="connection-card">
          <span class="connection-indicator"></span>
          <div>
            <strong>NAS not connected</strong>
            <small>Connection pending</small>
          </div>
        </div>

        <button class="nav-item" data-nav="Settings">
          <span class="nav-icon">⚙</span>
          <span>Settings</span>
        </button>

        <div class="sidebar-footer">
          NexaNAS AI <span>·</span> Document intelligence
        </div>
      </div>
    </aside>

    <main class="main-area">

      <header class="topbar">
        <div class="breadcrumb">
          <span>Workspace</span>
          <span class="breadcrumb-divider">/</span>
          <strong id="currentPage">Overview</strong>
        </div>

        <div class="topbar-right">
          <span class="security-label">
            <span>◆</span> Private workspace
          </span>
          <div class="user-avatar">BF</div>
        </div>
      </header>

      <div class="page-content">

        <section class="welcome-section">
          <div>
            <span class="eyebrow">YOUR INTELLIGENT DOCUMENT WORKSPACE</span>
            <h1>Your documents.<br><span>One intelligent workspace.</span></h1>
            <p>
              Find information, understand your files, and discover useful
              insights with AI-powered document intelligence.
            </p>
          </div>
        </section>

        <section class="search-panel">
          <div class="search-heading">
            <div class="search-symbol">✦</div>
            <div>
              <h2>Ask your documents</h2>
              <p>Find answers across your documents using natural language.</p>
            </div>
          </div>

          <textarea
            id="documentQuestion"
            placeholder="Ask something like: Find the latest project report and summarise its key findings..."
          ></textarea>

          <div class="search-bottom">
            <span class="search-hint">Evidence-backed answers are coming soon.</span>
            <button id="searchButton" class="primary-button">
              Search documents <span>→</span>
            </button>
          </div>

          <div id="searchMessage" class="search-message" aria-live="polite"></div>
        </section>

        <section class="stats-grid">
          <article class="stat-card">
            <span class="stat-icon">▤</span>
            <div class="stat-value">0</div>
            <div class="stat-label">Documents indexed</div>
          </article>

          <article class="stat-card">
            <span class="stat-icon">⌕</span>
            <div class="stat-value">0</div>
            <div class="stat-label">Searches performed</div>
          </article>

          <article class="stat-card">
            <span class="stat-icon">◇</span>
            <div class="stat-value">0</div>
            <div class="stat-label">Knowledge insights</div>
          </article>
        </section>

        <section class="documents-section">
          <div class="section-heading">
            <div>
              <h2>Recent documents</h2>
              <p>Your recently accessed files will appear here.</p>
            </div>
            <button class="text-button" data-nav="Documents">
              View all →
            </button>
          </div>

          <div class="empty-state">
            <div class="empty-icon">▤</div>
            <h3>Your document workspace is waiting</h3>
            <p>
              Connect your UGREEN NAS to begin exploring, searching,
              and understanding your documents.
            </p>
            <span class="coming-soon-label">NAS connection not configured</span>
          </div>
        </section>

        <footer class="main-footer">
          <span>NexaNAS AI</span>
          <span>Private by design. Intelligent by nature.</span>
        </footer>

      </div>
    </main>
  </div>
`

// Sidebar navigation
document.querySelectorAll('[data-nav]').forEach(button => {
  button.addEventListener('click', () => {
    const page = button.dataset.nav

    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active')
    })

    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.dataset.nav === page) {
        item.classList.add('active')
      }
    })

    document.querySelector('#currentPage').textContent = page

    if (page !== 'Overview') {
      document.querySelector('#searchMessage').textContent =
        `${page} workspace is being prepared.`
    } else {
      document.querySelector('#searchMessage').textContent = ''
    }
  })
})

// Honest placeholder until document search is connected
document.querySelector('#searchButton').addEventListener('click', () => {
  const question = document.querySelector('#documentQuestion').value.trim()
  const message = document.querySelector('#searchMessage')

  if (!question) {
    message.textContent = 'Please enter a question about your documents.'
    return
  }

  message.textContent =
    'Document search is not connected yet. Your question has not been sent or stored.'
})
