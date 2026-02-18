# 📂 Contexto de Funcionalidades e Estado Atual

Este documento detalha as implementações recentes baseadas nas solicitações de contexto (Resumo Rápido, Bilinguismo, Bullet Points) e descreve a arquitetura atual da aplicação.

---

## 1. Contexto das Solicitações Implementadas

### A. Funcionalidade: Pós-Processamento (Resumo Rápido)
**O Pedido:** Criar uma nova aba com um resumo listado de 5 a 10 pontos chaves e um texto breve (máx 2 linhas), gerado a partir da análise principal.
**A Implementação:**
*   **Lógica de "Chain of Thought":** A aplicação não gera o resumo do zero. Ela primeiro realiza a análise pesada (transcrição + estruturação). Assim que o texto completo retorna, ele é enviado novamente para o Gemini com um prompt específico de sumarização.
*   **Benefício:** Isso garante que o resumo seja extremamente fiel à análise detalhada, agindo como uma camada de "curadoria" sobre o conteúdo gerado.

### B. Estrutura Visual: Bullet Points e Limites
**O Pedido:** Estruturar o resumo rápido em bullet points com espaçamento (Loose List) e limitar o texto introdutório.
**A Implementação:**
*   **Prompt Engineering Rígido:** O prompt instrui explicitamente a pular uma linha entre os bullets points para melhorar a leitura.
*   **Formatação:** O texto introdutório é forçado a ter no máximo 2 linhas para garantir leitura dinâmica (leitura em < 30 segundos).

### C. Internacionalização: Versão Bilíngue (PT-BR / EN)
**O Pedido:** Adicionar uma versão em inglês abaixo da versão em português, mas com vocabulário acessível.
**A Implementação:**
*   **Nivelamento de Linguagem (Tiered Language):**
    *   **Português:** Nível Nativo/Profissional (Editor Sênior).
    *   **Inglês:** Nível **CEFR B1/B2 (Intermediário)**. O prompt proíbe o uso de jargões complexos e palavras obscuras, focando em "Plain English" para facilitar a compreensão global.
*   **Estrutura Markdown:** O output é formatado com headers (`## 🇧🇷`, `## 🇺🇸`) para separação visual clara.

---

## 2. Estado Atual da Aplicação

### 🏗️ Arquitetura Técnica

A aplicação é uma **Single Page Application (SPA)** construída com React 19 e TypeScript, focada em simplicidade e performance (sem backend próprio, comunicando-se diretamente com a API do Google).

#### Fluxo de Dados Principal
1.  **Entrada:** Usuário insere Texto, URL do YouTube ou Arquivo.
2.  **Processamento Primário (`analyzeTranscript` / `transcribeUrl` / `transcribeFile`):**
    *   Seleciona o modelo adequado (`gemini-3-flash-preview` para texto/URL, `gemini-2.5-flash-native-audio` para arquivos).
    *   Aplica o **Prompt Mestre** (Pareto 80/20, Feynman, Active Recall).
3.  **Processamento Secundário (`generateQuickSummary`):**
    *   Pega o resultado do passo 2.
    *   Aplica o **Prompt de Resumo** (Bilingue, Bullets, Inglês Simplificado).
4.  **Renderização (`ResultDisplay`):**
    *   Gerencia o estado de visualização através de abas ("Análise Completa" vs "Resumo Rápido").
    *   Processa Markdown para HTML.

### 🧩 Componentes Chave

*   **`App.tsx`:**
    *   Controlador central. Gerencia o estado da aplicação (`IDLE`, `PROCESSING`, `SUCCESS`).
    *   Orquestra as chamadas de API sequenciais (Análise -> Resumo).
    *   Gerencia os inputs (File, Text, URL).

*   **`services/geminiService.ts`:**
    *   Contém toda a lógica de comunicação com o SDK `@google/genai`.
    *   Armazena os **Prompts do Sistema**. É aqui que a "mágica" da estruturação do conhecimento acontece.
    *   Gerencia o streaming de arquivos grandes via API nativa de áudio.

*   **`components/ResultDisplay.tsx`:**
    *   Responsável pela interface do usuário final.
    *   Implementa a lógica de abas.
    *   Possui funcionalidades de exportação: Copiar para Clipboard, Baixar Markdown (com nomeação inteligente de arquivo) e Impressão (CSS específico para remover interfaces na hora de imprimir).

### 🤖 Modelos de IA em Uso

| Tarefa | Modelo Utilizado | Justificativa |
| :--- | :--- | :--- |
| **Texto / YouTube** | `gemini-3-flash-preview` | Janela de contexto enorme, raciocínio rápido e custo-benefício ideal para texto. |
| **Arquivos (Áudio/Vídeo)** | `gemini-2.5-flash-native-audio-preview-12-2025` | Capacidade multimodal nativa. "Ouve" o áudio diretamente sem necessidade de converter para texto antes (Whisper), resultando em maior precisão de nuances. |
| **Resumo Rápido** | `gemini-3-flash-preview` | Alta velocidade para processar o texto já gerado e criar a síntese. |

---

## 3. Próximos Passos Sugeridos

Com base na estrutura atual, evoluções naturais seriam:
1.  **Histórico Local:** Salvar as análises no `localStorage` do navegador para acesso posterior.
2.  **Chat com o Conteúdo:** Adicionar uma aba de Chat para fazer perguntas específicas sobre o vídeo/texto analisado.
3.  **Exportação PDF Nativa:** Gerar um PDF estilizado diretamente via JS (biblioteca `jspdf`) em vez de depender da impressão do navegador.
