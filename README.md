# 🧠 Gemini Transcribe & Analyze

A minimalist, high-performance web application designed for **Accelerated Learning**. The tool utilizes the Google Gemini API (Flash 3.0 models) to transcribe, summarize, and structure knowledge from YouTube videos and raw text.

[![View on GitHub](https://img.shields.io/badge/View_on_GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](YOUR_GITHUB_REPO_LINK_HERE)

## ✨ Key Features

### 1. Input Sources
*   **📝 Text & Transcription:** Paste raw text for immediate analysis.
*   **📺 YouTube:** Enter video links. The system uses *Google Search Grounding* to contextualize and analyze the content.

### 2. Artificial Intelligence Processing
The system uses **Advanced Prompt Engineering** focused on deep knowledge retention, generating:
*   **Executive Summary (Pareto Principle 80/20):** The central thesis and the most valuable insight.
*   **Elaborative Interrogation (Deep Dive):** Causal questions ("Why?", "How?") to create deep connections.
*   **Feynman Explanation:** Simplifications and analogies for laypeople.
*   **Counterpoints & Critical Analysis:** Alternative views, limitations, and the "Devil's Advocate".
*   **Structured Notes (Adapted Cornell Method):** Review cues and note summaries.
*   **Action Items (GTD):** Practical steps for execution.

### 3. Export & Usability
*   **🖨️ Read Mode/PDF:** Clean interface that removes menus and forms when printing or saving as PDF.
*   **⬇️ Markdown Download:** Downloads the report in `.md` format with smart naming.
*   **⚡ Quick Summary:** A secondary tab with a "Flash" summary in English (B1/B2) for instant review.

---

## 🛠️ Technologies Used

*   **Frontend:** React 19, TypeScript
*   **Styling:** Tailwind CSS (Responsive and minimalist design)
*   **Icons:** Lucide React
*   **Text Rendering:** React Markdown
*   **AI Engine:** Google GenAI SDK (`@google/genai`)
    *   Main Model: `gemini-3-flash-preview`

---

## 🚀 How to Use

1.  **Select Mode:** Click the tabs to choose between Text or YouTube.
2.  **Input Content:** Paste the text or the link.
3.  **Process:** Click "Start Analysis".
4.  **Study:** Switch between "Full Analysis" and "Quick Summary".
5.  **Export:** Use the buttons (Header or Footer) to Download, Copy, or Print.

---

## ⚠️ API Key Configuration

This project requires a Google Gemini API Key.
The key must be configured as an environment variable:

`API_KEY=your_google_ai_studio_key_here`

> **Note:** Do not share your API key publicly. If hosting the application on the web, configure domain restrictions in the Google Cloud console.