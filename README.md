# NexaMind AI

**Your AI Study Companion — Learn Smarter, Go Further.**

NexaMind AI is an AI-powered study companion that helps learners transform their notes and study topics into useful learning resources. Built with Firebase AI Logic and Google's Gemini AI technology, it makes studying more interactive, accessible, and effective.

## Features

NexaMind AI provides four study tools:

- **Summarize:** Transform lengthy study notes into clear, organized summaries.
- **Explain:** Understand difficult concepts through simple, beginner-friendly explanations.
- **Create Quiz:** Generate multiple-choice questions with answers and explanations to test your understanding.
- **Flashcards:** Create question-and-answer flashcards for active recall and revision.

## Technology Stack

- HTML5
- CSS3
- JavaScript (ES Modules)
- Vite
- Firebase AI Logic
- Google Gemini AI
- Firebase App Check
- Marked — Markdown rendering
- DOMPurify — HTML sanitization

## How It Works

1. Open NexaMind AI.
2. Enter your study notes or a topic.
3. Select Summarize, Explain, Create Quiz, or Flashcards.
4. Select **Generate with NexaMind**.
5. Review your generated learning material.

## Run Locally

### Requirements

- Node.js 22 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/ewohbenjaminf/NexaMind-AI.git
cd NexaMind-AI
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

The production-ready files are generated in the `dist` directory.

## Deployment

NexaMind AI is configured for deployment to GitHub Pages through GitHub Actions. Pushing changes to the `main` branch triggers the automated build and deployment workflow.

## Security

Firebase App Check is configured to help protect access to Firebase services. Markdown-generated content is sanitized with DOMPurify before being displayed.

## Project

**Developer:** Ewoh Benjamin Friday

**Repository:** https://github.com/ewohbenjaminf/NexaMind-AI

**Hackathon:** BuildHybridAI 2026

---

NexaMind AI — Turning study notes into knowledge.