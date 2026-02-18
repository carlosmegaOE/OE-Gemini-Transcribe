# 📂 Features Context & Current State

This document details recent implementations based on context requests (Quick Summary, Bilingual, Bullet Points) and describes the current application architecture.

---

## 1. Context of Implemented Requests

### A. Feature: Post-Processing (Quick Summary)
**The Request:** Create a new tab with a listed summary of 5 to 10 key points and a brief text (max 2 lines), generated from the main analysis.
**The Implementation:**
*   **"Chain of Thought" Logic:** The application does not generate the summary from scratch. It first performs the heavy analysis (transcription + structuring). Once the full text returns, it is sent back to Gemini with a specific summarization prompt.
*   **Benefit:** This ensures the summary is extremely faithful to the detailed analysis, acting as a "curation" layer over the generated content.

### B. Visual Structure: Bullet Points and Limits
**The Request:** Structure the quick summary into spaced bullet points (Loose List) and limit the introductory text.
**The Implementation:**
*   **Rigid Prompt Engineering:** The prompt explicitly instructs to skip a line between bullet points to improve readability.
*   **Formatting:** The introductory text is forced to be a maximum of 2 lines to ensure dynamic reading (reading in < 30 seconds).

### C. Internationalization: English Version
**The Request:** Ensure the output is in English with accessible vocabulary.
**The Implementation:**
*   **Tiered Language:**
    *   **Prompt Instruction:** Mandatory English output.
    *   **Level:** **CEFR B1/B2 (Intermediate)**. The prompt prohibits the use of complex jargon and obscure words, focusing on "Plain English" for easy global comprehension.
*   **Markdown Structure:** The output is formatted with specific headers for clear visual separation.

---

## 2. Current Application State

### 🏗️ Technical Architecture

The application is a **Single Page Application (SPA)** built with React 19 and TypeScript, focused on simplicity and performance (no backend, communicating directly with the Google API).

#### Main Data Flow
1.  **Input:** User enters Text, YouTube URL, or File.
2.  **Primary Processing (`analyzeTranscript` / `transcribeUrl` / `transcribeFile`):**
    *   Selects the appropriate model (`gemini-3-flash-preview` for text/URL, `gemini-2.5-flash-native-audio` for files).
    *   Applies the **Master Prompt** (Pareto 80/20, Feynman, Active Recall).
3.  **Secondary Processing (`generateQuickSummary`):**
    *   Takes the result from step 2.
    *   Applies the **Summary Prompt** (Bullets, Simplified English).
4.  **Rendering (`ResultDisplay`):**
    *   Manages view state via tabs ("Full Analysis" vs "Quick Summary").
    *   Processes Markdown to HTML.

### 🧩 Key Components

*   **`App.tsx`:**
    *   Central controller. Manages application state (`IDLE`, `PROCESSING`, `SUCCESS`).
    *   Orchestrates sequential API calls (Analysis -> Summary).
    *   Manages inputs (File, Text, URL).

*   **`services/geminiService.ts`:**
    *   Contains all logic for communicating with the `@google/genai` SDK.
    *   Stores **System Prompts**. This is where the knowledge structuring "magic" happens.
    *   Manages large file streaming via native audio API.

*   **`components/ResultDisplay.tsx`:**
    *   Responsible for the end-user interface.
    *   Implments tab logic.
    *   Features export functionalities: Copy to Clipboard, Download Markdown (with smart file naming), and Print (specific CSS to remove interfaces when printing).

### 🤖 AI Models in Use

| Task | Model Used | Justification |
| :--- | :--- | :--- |
| **Text / YouTube** | `gemini-3-flash-preview` | Huge context window, fast reasoning, and ideal cost-benefit for text. |
| **Files (Audio/Video)** | `gemini-2.5-flash-native-audio-preview-12-2025` | Native multimodal capability. "Listens" to audio directly without needing to convert to text first (Whisper), resulting in higher nuance accuracy. |
| **Quick Summary** | `gemini-3-flash-preview` | High speed to process the already generated text and create the synthesis. |

---

## 3. Suggested Next Steps

Based on the current structure, natural evolutions would be:
1.  **Local History:** Save analyses in browser `localStorage` for later access.
2.  **Chat with Content:** Add a Chat tab to ask specific questions about the analyzed video/text.
3.  **Native PDF Export:** Generate a stylized PDF directly via JS (`jspdf` library) instead of relying on browser printing.