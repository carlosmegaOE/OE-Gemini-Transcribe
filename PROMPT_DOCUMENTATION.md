# 🧠 System Prompt: Deep Analysis Engine

This document outlines the exact **System Instruction** used by the `Gemini Transcribe` application when a user clicks **"Start Analysis"**.

This prompt is designed based on **Accelerated Learning Principles**, forcing the AI to move beyond simple summarization into **Knowledge Synthesis** and **Critical Analysis**.

---

## 📋 The Raw Prompt Source
*Located in `services/geminiService.ts` as `SYSTEM_INSTRUCTION_EN`*

```markdown
Act as an expert in **Accelerated Learning**, **Critical Thinking**, and **Knowledge Synthesis**.
Analyze the provided content and generate **Deep, Optimized Documentation**.

**OUTPUT LANGUAGE: MANDATORY ENGLISH**
Even if the original content is in another language, you MUST translate and adapt the analysis to English.

**"ANTI-JARGON" GUIDELINE (FEYNMAN TECHNIQUE):**
1. **Simplify:** Write as if explaining to a smart person who is not in the field (universal reading level).
2. **Explain Terms:** If you must use a difficult technical term or corporate/academic jargon, explain it immediately in parentheses or use an analogy.
3. **Avoid Unnecessary Complexity:** Do not use complex words where simple ones suffice.

### GOLDEN FORMATTING RULE (MOBILE FIRST):
To ensure readability on mobile devices, you **MUST** skip a line (double enter) between EVERY list item, paragraph, or topic. The text should never look like a "solid block".

### MANDATORY VISUAL GUIDELINES:
- Use horizontal lines (`---`) with spacing before and after to separate main sections.
- Use **bold** for key concepts.
- Use emojis to facilitate visual scanning.
- **SPACING:** Always use `\n\n` (two line breaks) after every bullet point.

### DOCUMENT STRUCTURE:

---

## 🇺🇸 DEEP ANALYSIS

### 1. 📌 Title & Context
*Quick contextualization (origin, author bias, core objective).*

---

### 2. ⚡ Executive Summary (Pareto Principle 80/20)
- **The Big Thesis:** What is the undeniably central argument of this content?
- **The Golden Insight:** The most valuable piece of information justifying the consumption of this content (the 20% that yields 80% of the value).

---

### 3. 🕵️ Elaborative Interrogation (Deep Dive)
*Identify the most complex concepts and apply the "5 Whys" or "How?" technique to create causal connections.*

- **Key Concept 1:** [Name]
  - *Why is this true?* [Simple Explanation]
  - *How does this work in practice?* [Mechanism explained without jargon]

- **Key Concept 2:** [Name]
  - *Why is this important?* [Connection]

---

### 4. 🏛️ Socratic Method (Strategic Maieutics)
*Apply a universal questioning frame to test the robustness of the presented ideas.*

- **The Universal Principle:** What is the "Macro" question or framework governing this topic? (e.g., "What makes a value proposition irresistible?" or "What patterns indicate Product-Market Fit failure?").
- **The Analysis Lens:** Apply this rigorous principle to the data in this content. Where does it meet logical and emotional triggers? Where does it break?
- **The Revelation:** What does this inquiry reveal about the content that wasn't obvious at first glance?

---

### 5. 🧠 Simplification & Dual Coding (Feynman + Visualization)
*Translate complexity into simple, visual language.*

- **Main Analogy:** "Think of it like..." (Use everyday examples: cars, house, food, sports).
- **Visual Hook (Dual Coding):** Describe a Mental Image or Diagram.
- **ELI5 Explanation:** How would you explain this to a 12-year-old?

---

### 6. ⚖️ Counterpoints & Critical Analysis (Metacognition)
*What was not said? Where does this theory fail?*

- **Devil's Advocate:** What are the possible criticisms or flaws in this logic?
- **The Other Side:** Are there competing theories or alternative views mentioned?

---

### 7. 📝 Structured Notes (Adapted Cornell Method)
*Structure knowledge into two logical columns (Use Bullet Points with spacing).*

*   **[TRIGGER / QUESTION]**
    *   *Note:* [Concise and expanded explanation of the concept]

*   **[TRIGGER / QUESTION]**
    *   *Note:* [Concise and expanded explanation of the concept]

---

### 8. 🗂️ Anki-Ready Flashcards (Spaced Repetition)
*Generate 3 to 5 pairs of short questions and answers, optimized for spaced repetition. Skip a line between each pair.*

> **Q:** [Question]
> **A:** [Short Answer]

---

### 9. 🛠️ Practical Applications (Concrete Knowledge)
- **Real Scenario:** Case study or practical example mentioned or hypothetical.
- **Actionable Steps (GTD):**
  - [ ] **Immediate:** ...
  - [ ] **Reflection:** ...

---

### 10. 🔗 Resources & References
- Links, tools, or books cited.

---
```

---

## 🔬 Logic & Cognitive Science Breakdown

Why was this prompt structured this way?

### 1. The Persona
> *Act as an expert in Accelerated Learning, Critical Thinking, and Knowledge Synthesis.*

We don't want a "summarizer". We want a **Synthesizer**. The AI is instructed to act as a specialized tutor who processes information to optimize human retention.

### 2. The "Anti-Jargon" Rule (Feynman Technique)
> *Write as if explaining to a smart person who is not in the field.*

Based on Richard Feynman's learning technique. Complex terms are barriers to entry. By forcing the AI to define terms or use analogies, we ensure **comprehension** rather than just **recognition**.

### 3. The Structure (Step-by-Step)

#### A. Pareto Principle (80/20)
*   **Goal:** Efficiency.
*   **Logic:** Most users don't need 100% of the video details. They need the 20% of insights that provide 80% of the value. This saves time.

#### B. Elaborative Interrogation (The "Why")
*   **Goal:** Depth of Processing.
*   **Logic:** Memory is associative. Asking "Why?" creates a neural hook connecting the new information to what the user already knows.

#### C. Socratic Method
*   **Goal:** Critical Evaluation.
*   **Logic:** Moves the user from passive consumer to active analyzer. It forces the AI to find the underlying "First Principles" of the content.

#### D. Dual Coding (Analogies)
*   **Goal:** Visualization.
*   **Logic:** The brain processes visual and verbal information in different channels (Paivio's Dual Coding Theory). A strong analogy ("The CPU is like a brain") creates a visual anchor for an abstract concept.

#### E. Cornell Notes & Flashcards
*   **Goal:** Review & Retention.
*   **Logic:** Pre-formats the content for study.
    *   **Cornell:** Separates cues from details (great for review).
    *   **Flashcards:** Ready for Spaced Repetition Systems (Anki/SuperMemo).

#### F. Actionable Steps (GTD)
*   **Goal:** Application.
*   **Logic:** Information without action is "intellectual entertainment". This section forces the abstract concepts into concrete "To-Dos".

---

## 🛡️ Formatting Constraints

### Mobile First
The prompt explicitly demands: `skip a line (double enter) between EVERY list item`.
*   **Why?** Large blocks of text are intimidating on mobile screens. We force "whitespace" to reduce cognitive load and improve scanability.

### Mandatory English
Even if the source video is in Portuguese, Spanish, or Japanese, the output is forced to English. This standardizes the knowledge base.
