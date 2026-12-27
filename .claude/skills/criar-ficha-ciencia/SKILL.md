---
name: criar-ficha-ciencia
description: "Use when creating, editing, translating, or reviewing an individual Eureka science activity sheet for preteens and teenagers."
---

# Criar uma ficha de ciências

Segue este fluxo ao acrescentar ou rever uma ficha Eureka. Mantém a atividade no centro e aplica as instruções gerais de `CLAUDE.md`. Antes de criar um commit com alterações de conteúdo científico, executa também o skill `validar-conteudo-cientifico`.

## Preparar o conteúdo

1. Identifica a pergunta científica e o que a pessoa vai fazer ou observar. Se a proposta for sobretudo explicativa, procura uma forma segura e realista de a tornar explorável.
2. Escreve em português europeu (ou no idioma de destino, se for uma tradução), com linguagem clara para pré-adolescentes e adolescentes, sem infantilizar nem exigir conhecimentos que não estejam explicados.
3. Usa a estrutura existente no projeto. Não inventes uma página, componente ou esquema de dados novo se o modelo atual servir.
4. Classifica a atividade segundo o esforço real:
   - **Explorar:** uma pergunta direta e uma observação simples.
   - **Investigar:** comparação, repetição ou registo de observações.
   - **Aprofundar:** combinação de ideias, planeamento ou interpretação mais exigente.
   Os níveis não representam capacidade, idade fixa nem uma ordem obrigatória.

## Estrutura editorial mínima

Inclui apenas o que for adequado à atividade, mantendo a ficha concisa:

- Título e tema.
- Pergunta ou objetivo.
- Nível de complexidade.
- Referências científicas que sustentem as afirmações centrais, com dados bibliográficos suficientes para as localizar.
- Materiais, se forem necessários.
- Passos claros e numerados.
- O que observar ou comparar.
- Explicação científica rigorosa e proporcional.
- Avisos de segurança pertinentes e indicação de supervisão adulta quando necessária.

Duração, variantes, registo de resultados e outros metadados são opcionais. Não acrescentes secções vazias nem campos só para cumprir um molde.

## Segurança, rigor e recursos

- Avalia materiais, riscos, descarte e supervisão antes de recomendar uma atividade. Não proponhas experiências perigosas.
- Distingue observações, hipóteses e explicações. Indica limites de uma simulação ou modelo quando isso puder levar a uma conclusão errada.
- Associa as referências às afirmações que sustentam. Não inventes fontes nem trates uma lista de ligações sem relação explícita como evidência suficiente.
- Usa apenas imagens e recursos com licença livre verificável que permita a publicação e redistribuição no site. Regista a fonte e a licença junto do conteúdo ou no local de créditos definido pelo projeto; não assumas que uma imagem encontrada na Internet é reutilizável.
- Se a ficha for uma tradução, preserva o significado científico, adapta a linguagem ao idioma de destino e guarda-a num ficheiro próprio desse idioma; não traduzas mecanicamente medidas, avisos ou expressões idiomáticas.

## Integração e verificação

- Acrescenta o conteúdo na localização e no formato usados pelas restantes fichas. Confirma que tema, nível, idioma e identificador/slug são consistentes com o projeto.
- Verifica ligações, apresentação em ecrã estreito, acessibilidade dos ícones e atribuição de recursos externos.
- Executa os testes ou verificações relevantes para a alteração. Se ainda não existir infraestrutura de testes, faz uma verificação manual objetiva e regista a limitação no resumo do trabalho.
- Se a implementação técnica ou o fluxo de contribuição mudar, atualiza a documentação técnica correspondente antes de pedir integração.
