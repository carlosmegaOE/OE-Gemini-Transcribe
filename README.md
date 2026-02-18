# 🧠 Gemini Transcribe & Analyze

Uma aplicação web minimalista de alta performance projetada para **Aprendizado Acelerado**. A ferramenta utiliza a API Google Gemini (modelos 3.0 Flash) para transcrever, resumir e estruturar conhecimento a partir de vídeos do YouTube e textos brutos.

## ✨ Funcionalidades Principais

### 1. Fontes de Entrada
*   **📝 Texto & Transcrição:** Cole textos brutos para análise imediata.
*   **📺 YouTube:** Insira links de vídeos. O sistema utiliza *Google Search Grounding* para contextualizar e analisar o conteúdo.

### 2. Processamento de Inteligência Artificial
O sistema utiliza um **Prompt de Engenharia Avançada** focado em retenção de conhecimento profunda, gerando:
*   **Resumo Executivo (Lei de Pareto 80/20):** A tese central e o insight mais valioso.
*   **Interrogação Elaborativa (Deep Dive):** Perguntas causais ("Por que?", "Como?") para criar conexões profundas.
*   **Explicação Feynman:** Simplificações e analogias para leigos.
*   **Contrapontos e Análise Crítica:** Visões alternativas, limitações e o "Advogado do Diabo".
*   **Notas Estruturadas (Método Cornell Adaptado):** Pistas de revisão e resumo de notas.
*   **Action Items (GTD):** Passos práticos para execução.

### 3. Exportação e Usabilidade
*   **🖨️ Modo Leitura/PDF:** Interface limpa que remove menus e formulários ao imprimir ou salvar como PDF.
*   **⬇️ Download Markdown:** Baixa o relatório em formato `.md` com nomeação inteligente.
*   **⚡ Resumo Bilíngue Rápido:** Uma aba secundária com um resumo "Flash" em Português e Inglês (B1/B2) para revisão instantânea.

---

## 🛠️ Tecnologias Utilizadas

*   **Frontend:** React 19, TypeScript
*   **Estilização:** Tailwind CSS (Design responsivo e minimalista)
*   **Ícones:** Lucide React
*   **Renderização de Texto:** React Markdown
*   **AI Engine:** Google GenAI SDK (`@google/genai`)
    *   Modelo Principal: `gemini-3-flash-preview`

---

## 🚀 Como Usar

1.  **Selecione o modo:** Clique nas abas para escolher entre Texto ou YouTube.
2.  **Insira o conteúdo:** Cole o texto ou o link.
3.  **Processe:** Clique em "Gerar Análise Estruturada".
4.  **Estude:** Alterne entre "Análise Completa" e "Resumo Rápido".
5.  **Exporte:** Use os botões (Topo ou Rodapé) para Baixar, Copiar ou Imprimir.

---

## ⚠️ Configuração da API Key

Este projeto requer uma chave de API do Google Gemini.
A chave deve ser configurada como uma variável de ambiente:

`API_KEY=sua_chave_aqui_do_google_ai_studio`

> **Nota:** Não compartilhe sua chave de API publicamente. Se for hospedar a aplicação na web, configure as restrições de domínio no console do Google Cloud.