# 🧠 Accelerated Learning Techniques & Prompts Manual

This document details the 10 knowledge retention techniques used by the **Gemini Transcribe** AI engine.

Below each technique, you will find a **"Prompt Snippet"** ready for use. You can copy these blocks and paste them into any LLM (ChatGPT, Claude, Gemini Advanced) to force this type of reasoning.

---

## 1. Pareto Principle (80/20 Rule)
**What it is:** The idea that 80% of results come from 20% of causes. In learning, it means you don't need to memorize everything, but rather identify the 20% of crucial concepts that explain 80% of the subject.
**App Application:** "Executive Summary".

📋 **Prompt Snippet:**
```markdown
### 80/20 Analysis (Pareto)
Identify the 20% of information in this content that delivers 80% of the total value.
- **The Big Thesis:** What is the single central argument that, if removed, makes the content lose its meaning?
- **The Golden Insight:** What is the most valuable and actionable piece of information here?
```

---

## 2. Feynman Technique (Simplification)
**What it is:** If you can't explain something simply, you haven't understood it. Richard Feynman advocated using analogies and jargon-free language to ensure real comprehension, not just term memorization.
**App Application:** "Simplified Explanation".

📋 **Prompt Snippet:**
```markdown
### Feynman Explanation
Act as if you were explaining this concept to a smart 12-year-old or a layperson at a bar.
- Use **real-world analogies** (e.g., "DNA is like an IKEA instruction manual...").
- Avoid technical jargon. If you must use a technical term, define it immediately in parentheses.
```

---

## 3. Elaborative Interrogation
**What it is:** The act of constantly asking "Why is this true?" and "How does this work?". This forces the brain to create causal connections between the new concept and what you already know, strengthening long-term memory.
**App Application:** "Deep Dive / Interrogation".

📋 **Prompt Snippet:**
```markdown
### Elaborative Interrogation (Deep Dive)
Select the 3 most complex or counter-intuitive concepts from the text and apply the "5 Whys" technique:
1. **Concept:** [Name]
   - *Why is this true?* [Causal Explanation]
   - *How does this connect to the previous concept?* [Connection]
   - *What would be the consequence if this were FALSE?* [Proof by contradiction]
```

---

## 4. Active Recall
**What it is:** Testing yourself *before* or *right after* consuming content, rather than just passively re-reading. The effort to retrieve strengthens neural pathways.
**App Application:** "Fixation Quiz".

📋 **Prompt Snippet:**
```markdown
### Active Recall Quiz
Generate 5 challenging questions about the content.
**Rules:**
1. Questions cannot be "Yes/No". They must require explanation.
2. Do not show the answer immediately after the question. Group answers at the end or hide them with a Spoiler tag if possible.
```

---

## 5. Cornell Method (Structured Notes)
**What it is:** A note-taking system that divides the paper into: Notes (content), Cues (keywords/side questions), and Summary. Facilitates quick review by covering the notes column and looking only at cues.
**App Application:** "Structured Notes".

📋 **Prompt Snippet:**
```markdown
### Adapted Cornell Notes
Structure the output into two logical "columns":
- **Left Column (Triggers):** Keywords, important dates, or essential questions.
- **Right Column (Notes):** The expanded explanation corresponding to the trigger.
```

---

## 6. Dual Coding
**What it is:** Combining verbal and visual representations. Since LLMs are text-based, we simulate this using rich formatting, emojis, and spatial structuring to help the brain "see" the text structure.
**App Application:** Intensive use of Emojis, Bold, and Markdown.

📋 **Prompt Snippet:**
```markdown
### Visual Formatting (Dual Coding)
Do not give me a solid block of text.
- Use pertinent emojis for each section to create visual anchors.
- Use **Bold** for technical terms.
- Use lists (bullets) to break down complexity.
```

---

## 7. Concrete Examples
**What it is:** Abstract ideas are hard to remember. Connecting concepts to concrete real-world examples makes memory "sticky".
**App Application:** "Practical Applications".

📋 **Prompt Snippet:**
```markdown
### Concretization
For each theoretical concept presented, provide a **Real World Example**.
- If the text is theoretical, create a hypothetical case study.
- Show the concept in action.
```

---

## 8. Spaced Repetition
**What it is:** Reviewing content at increasing intervals (today, tomorrow, next week).
**App Application:** While the app doesn't control time, creating *Flashcards* and *Action Items* prepares material for insertion into repetition systems (like Anki).

📋 **Prompt Snippet:**
```markdown
### Anki / Flashcards Preparation
Create 5 Front/Back pairs ideal for flashcards:
- **Front:** [Question or Concept]
- **Back:** [Short and objective answer]
```

---

## 9. Metacognition (Thinking about Thinking)
**What it is:** Reflecting on the learning process itself and the limitations of the content. Involves questioning author bias and what is missing from the explanation.
**App Application:** "Critique and Counterpoints".

📋 **Prompt Snippet:**
```markdown
### Metacognitive Analysis
- **Devil's Advocate:** What are the logical flaws in this argument?
- **What was NOT said:** What did the author purposefully omit?
- **Bias:** What is the author's perspective or interest here?
```

---

## 10. Interleaving
**What it is:** Mixing different topics or types of problems instead of focusing on just one for too long (block practice).
**App Application:** The app structures content varying between Theory (Pareto/Interrogation), Practice (Examples), and Test (Active Recall), creating an interleaved reading flow.

📋 **Prompt Snippet:**
```markdown
### Interleaved Structure
When explaining content, alternate between:
1. Theoretical Definition.
2. Immediate Practical Example.
3. A quick test question about what was just read.
Do not group all theory at the beginning and all examples at the end.
```