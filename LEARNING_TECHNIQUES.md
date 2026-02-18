# 🧠 Manual de Técnicas de Aprendizado Acelerado & Prompts

Este documento detalha as 10 técnicas de retenção de conhecimento utilizadas pelo motor de IA do **Gemini Transcribe**. 

Abaixo de cada técnica, você encontrará um **"Snippet de Prompt"** pronto para uso. Você pode copiar esses blocos e colá-los em qualquer LLM (ChatGPT, Claude, Gemini Advanced) para forçar esse tipo de raciocínio.

---

## 1. Princípio de Pareto (Lei 80/20)
**O que é:** A ideia de que 80% dos resultados vêm de 20% das causas. No aprendizado, significa que você não precisa memorizar tudo, mas sim identificar os 20% de conceitos cruciais que explicam 80% do assunto.
**Aplicação no App:** "Resumo Executivo".

📋 **Prompt Snippet:**
```markdown
### Análise 80/20 (Pareto)
Identifique os 20% de informação deste conteúdo que entregam 80% do valor total.
- **A Grande Tese:** Qual é o único argumento central que, se removido, faz o conteúdo perder o sentido?
- **O Insight de Ouro:** Qual é a informação mais valiosa e acionável aqui?
```

---

## 2. Técnica Feynman (Simplificação)
**O que é:** Se você não consegue explicar algo de forma simples, você não entendeu. Richard Feynman defendia o uso de analogias e linguagem livre de jargões para garantir a compreensão real, não apenas a memorização de termos.
**Aplicação no App:** "Explicação Simplificada".

📋 **Prompt Snippet:**
```markdown
### Explicação Feynman
Atue como se estivesse explicando este conceito para uma criança de 12 anos inteligente ou para um leigo em uma mesa de bar.
- Use **analogias do mundo real** (ex: "O DNA é como um manual de instruções da IKEA...").
- Evite jargões técnicos. Se precisar usar um termo técnico, defina-o imediatamente entre parênteses.
```

---

## 3. Elaborative Interrogation (Interrogação Elaborativa)
**O que é:** O ato de constantemente perguntar "Por que isso é verdade?" e "Como isso funciona?". Isso força o cérebro a criar conexões causais entre o novo conceito e o que você já sabe, fortalecendo a memória de longo prazo.
**Aplicação no App:** "Deep Dive / Interrogação".

📋 **Prompt Snippet:**
```markdown
### Interrogação Elaborativa (Deep Dive)
Selecione os 3 conceitos mais complexos ou contra-intuitivos do texto e aplique a técnica dos "5 Porquês":
1. **Conceito:** [Nome]
   - *Por que isso é verdade?* [Explicação Causal]
   - *Como isso se conecta com o conceito anterior?* [Conexão]
   - *Qual seria a consequência se isso FOSSE MENTIRA?* [Prova por contradição]
```

---

## 4. Active Recall (Recuperação Ativa)
**O que é:** Testar a si mesmo *antes* ou *logo após* consumir o conteúdo, em vez de apenas reler passivamente. O esforço de tentar lembrar fortalece as vias neurais.
**Aplicação no App:** "Quiz de Fixação".

📋 **Prompt Snippet:**
```markdown
### Active Recall Quiz
Gere 5 perguntas desafiadoras sobre o conteúdo.
**Regras:**
1. As perguntas não podem ser de "Sim/Não". Devem exigir explicação.
2. Não mostre a resposta imediatamente após a pergunta. Agrupe as respostas no final ou esconda-as com uma tag de Spoiler, se possível.
```

---

## 5. Método Cornell (Notas Estruturadas)
**O que é:** Um sistema de anotação que divide o papel em: Notas (conteúdo), Pistas (palavras-chave/perguntas laterais) e Resumo. Facilita a revisão rápida cobrindo a coluna de notas e olhando apenas as pistas.
**Aplicação no App:** "Notas Estruturadas".

📋 **Prompt Snippet:**
```markdown
### Notas Cornell Adaptadas
Estruture a saída em duas "colunas" lógicas:
- **Coluna da Esquerda (Gatilhos):** Palavras-chave, datas importantes ou perguntas essenciais.
- **Coluna da Direita (Notas):** A explicação expandida correspondente ao gatilho.
```

---

## 6. Dual Coding (Codificação Dupla)
**O que é:** Combinar representações verbais e visuais. Como LLMs são baseados em texto, simulamos isso usando formatação rica, emojis e estruturação espacial para ajudar o cérebro a "ver" a estrutura do texto.
**Aplicação no App:** Uso intensivo de Emojis, Negrito e Markdown.

📋 **Prompt Snippet:**
```markdown
### Formatação Visual (Dual Coding)
Não me dê um bloco de texto sólido.
- Use emojis pertinentes para cada seção para criar âncoras visuais.
- Use **Negrito** para termos técnicos.
- Use listas (bullets) para quebrar a complexidade.
```

---

## 7. Concrete Examples (Exemplos Concretos)
**O que é:** Ideias abstratas são difíceis de lembrar. Conectar conceitos a exemplos concretos do mundo real torna a memória "pegajosa".
**Aplicação no App:** "Aplicações Práticas".

📋 **Prompt Snippet:**
```markdown
### Concretização
Para cada conceito teórico apresentado, forneça um **Exemplo do Mundo Real**.
- Se o texto for teórico, crie um estudo de caso hipotético.
- Mostre o conceito em ação.
```

---

## 8. Spaced Repetition (Repetição Espaçada)
**O que é:** Revisar o conteúdo em intervalos crescentes (hoje, amanhã, semana que vem).
**Aplicação no App:** Embora o app não controle o tempo, a criação de *Flashcards* e *Action Items* prepara o material para ser inserido em sistemas de repetição (como Anki).

📋 **Prompt Snippet:**
```markdown
### Preparação para Anki / Flashcards
Crie 5 pares de Frente/Verso ideais para cartões de memória:
- **Frente:** [Pergunta ou Conceito]
- **Verso:** [Resposta curta e objetiva]
```

---

## 9. Metacognição (Pensar sobre o Pensar)
**O que é:** Refletir sobre o próprio processo de aprendizado e as limitações do conteúdo. Envolve questionar o viés do autor e o que falta na explicação.
**Aplicação no App:** "Crítica e Contrapontos".

📋 **Prompt Snippet:**
```markdown
### Análise Metacognitiva
- **Advogado do Diabo:** Quais são as falhas lógicas desse argumento?
- **O que NÃO foi dito:** O que o autor omitiu propositalmente?
- **Viés:** Qual é a perspectiva ou interesse do autor aqui?
```

---

## 10. Interleaving (Prática Entrelaçada)
**O que é:** Misturar diferentes tópicos ou tipos de problemas em vez de focar em um só por muito tempo (block practice).
**Aplicação no App:** O app estrutura o conteúdo variando entre Teoria (Pareto/Interrogação), Prática (Exemplos) e Teste (Active Recall), criando um fluxo entrelaçado de leitura.

📋 **Prompt Snippet:**
```markdown
### Estrutura Entrelaçada
Ao explicar o conteúdo, alterne entre:
1. Definição Teórica.
2. Exemplo Prático imediato.
3. Uma pergunta de teste rápida sobre o que acabou de ser lido.
Não agrupe toda a teoria no começo e todos os exemplos no final.
```