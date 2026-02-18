import { GoogleGenAI, Type } from "@google/genai";

// 1. Structure Definitions (System Prompt - English)
const SYSTEM_INSTRUCTION_EN = `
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
- Use horizontal lines (\`---\`) with spacing before and after to separate main sections.
- Use **bold** for key concepts.
- Use emojis to facilitate visual scanning.
- **SPACING:** Always use \`\n\n\` (two line breaks) after every bullet point.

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
`;

// Helper to convert file to base64
export const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64String,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const transcribeUrl = async (url: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not configured.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";
  
  // Explicit instruction for the model to use the tool correctly
  const userContent = `
  TASK: Analyze the YouTube video at this link: ${url}
  
  INSTRUCTION: Use the 'Google Search' tool to find the transcript, summary, discussions, and context about this video. 
  Based on this found information, generate the DEEP ANALYSIS requested in the system instructions. Remember to translate everything to Simple English.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userContent,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: SYSTEM_INSTRUCTION_EN,
      }
    });

    if (!response.text) {
      // Fallback message if model executes tool but refuses to generate text
      throw new Error("Gemini could not extract enough information from this video via Search. Try pasting the transcript manually.");
    }

    return response.text;
  } catch (error) {
    console.error("Gemini URL Error:", error);
    throw error;
  }
};

export const analyzeTranscript = async (text: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not configured.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview"; 

  const userContent = `
    ---
    RAW CONTENT:
    
    ${text}
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userContent,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_EN,
      }
    });

    if (!response.text) {
      throw new Error("Could not analyze the text.");
    }
    return response.text;
  } catch (error) {
    console.error("Gemini Text Analysis Error:", error);
    throw error;
  }
};

export const transcribeFile = async (file: File): Promise<AsyncIterable<string>> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not configured.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-2.5-flash-native-audio-preview-12-2025"; 

  const filePart = await fileToGenerativePart(file);
  
  try {
    const result = await ai.models.generateContentStream({
      model: model,
      contents: {
        parts: [
          filePart,
          { text: "Analyze the provided audio/video file. Output in Simple English." }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_EN
      }
    });

    return (async function* () {
        for await (const chunk of result) {
            if (chunk.text) {
                yield chunk.text;
            }
        }
    })();

  } catch (error) {
    console.error("Gemini File Error:", error);
    throw error;
  }
};

export const generateQuickSummary = async (analysisText: string): Promise<string> => {
  console.log(`[DEBUG_SERVICE] Starting generateQuickSummary.`);
  console.log(`[DEBUG_SERVICE] Input text length: ${analysisText.length} characters.`);

  if (!process.env.API_KEY) {
    console.error("[DEBUG_SERVICE] Error: Missing API Key.");
    return "Error: API Key not configured.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    You are a senior editor specializing in simplification. Based on the DETAILED ANALYSIS provided, create a "Flash Summary" focused on immediate retention.

    ### IMPORTANT - MOBILE FORMATTING:
    1. Add **TWO LINE BREAKS** (an empty whitespace) between EVERY list item.
    2. Use horizontal lines (\`---\`) to visually separate each subsection.

    ### LANGUAGE GUIDELINES:
    1. **English:** Professional but Simple. Avoid flowery words. Use CEFR B2 level (Plain English).

    ### MANDATORY OUTPUT FORMAT (MARKDOWN):
    
    ## ⚡ Executive Summary
    > **The Core Idea:** [1 simple sentence summary]
    ---
    **Overview:** [Max 2 simple lines]
    ---
    **Key Points:**
    * **[Topic 1]:** [Clear explanation without jargon]
    ... (5 to 8 bullets)
  `;

  const userContent = `
    CONTEXT FOR SUMMARY:
    ${analysisText}
  `;

  try {
    console.log(`[DEBUG_SERVICE] Sending request to model: ${model}`);
    const response = await ai.models.generateContent({
      model: model,
      contents: userContent,
      config: {
        systemInstruction: systemInstruction
      }
    });
    
    console.log(`[DEBUG_SERVICE] Response received. Candidates:`, response.candidates?.length);
    
    if (!response.text) {
        console.warn("[DEBUG_SERVICE] Empty response or blocked by safety filter.");
        console.log("[DEBUG_SERVICE] Full Response Object:", JSON.stringify(response, null, 2));
        return "Could not generate quick summary (Empty response).";
    }

    return response.text;
  } catch (error) {
    console.error("[DEBUG_SERVICE] CRITICAL ERROR in Quick Summary:", error);
    return `Error generating quick summary: ${(error as any).message}`;
  }
};

export const generateConceptImage = async (contextText: string): Promise<string | null> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not configured.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  // Use gemini-2.5-flash-image for general image generation tasks
  const model = "gemini-2.5-flash-image";

  // Limit context to avoid token limits, focus on the essence
  const shortContext = contextText.slice(0, 1500);

  const prompt = `
    TASK: Create a modern, minimalist infographic-style illustration representing the core concept of the text below.

    STYLE GUIDE:
    - **Aesthetic:** Flat Vector Art, Design Thinking, Tech Minimalist, "Isodraw" influence.
    - **Context:** Strategic Infographic, Systems Thinking, Abstract Flowcharts.
    - **Composition:** Isometric or 2D flat layout. Organized, structured, balanced.
    - **Elements:** Use icons, flow arrows, abstract shapes, and nodes to represent systems and connections.
    - **Colors:** Professional palette (Deep purples, blues, clean greys) on a white/clean background. High contrast.
    
    CRITICAL CONSTRAINT:
    - **NO TEXT:** Do not generate any letters, numbers, or words inside the image. Use visual metaphors and symbols only.

    CONTEXT TEXT:
    ${shortContext}
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "4:3",
        }
      }
    });

    // Extract image
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        return `data:image/png;base64,${base64EncodeString}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Generation Error:", error);
    throw error;
  }
};