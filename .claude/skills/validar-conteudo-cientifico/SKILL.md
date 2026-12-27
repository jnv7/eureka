---
name: validar-conteudo-cientifico
description: "Use before committing or publishing a new or changed Eureka science activity, to review scientific support, safety, clarity, and the limits of its model."
---

# Validar conteúdo científico

Rever a ficha como condição editorial antes de criar um commit de conteúdo ou pedir publicação. O objetivo é detetar afirmações sem apoio, referências inadequadas, riscos e conclusões que a atividade não permite. Não declares que o conteúdo está cientificamente validado só porque compila ou porque contém ligações.

## Procedimento

1. Identifica a ficha e enumera as afirmações científicas centrais, incluindo o que a experiência supostamente demonstra.
2. Para cada afirmação central, verifica se existe referência científica identificável e se a fonte realmente a sustenta. Prefere fontes primárias ou de síntese credíveis e adequadas ao tema; regista autor/entidade, título, publicação ou data e URL/DOI quando disponível.
3. Se não for possível consultar uma fonte, assinala explicitamente essa limitação. Não infiras que a referência apoia a afirmação apenas pelo título ou resumo não consultado.
4. Confirma que a atividade distingue observação, modelo, hipótese e explicação; verifica se as conclusões não excedem os resultados que a atividade permite observar.
5. Avalia materiais, procedimento, descarte, riscos e necessidade de supervisão para o público do Eureka. Pede revisão humana especializada se houver risco relevante ou incerteza científica material.
6. Verifica clareza para pré-adolescentes e adolescentes, consistência com o nível atribuído, acessibilidade dos controlos e recursos visuais com licença livre verificável e atribuição registada.
7. Executa as verificações estruturais e testes disponíveis para a ficha e os componentes associados. Trata esses resultados como validação técnica, distinta da revisão científica.

## Critérios de decisão

- **Aprovado para revisão editorial:** fontes consultáveis sustentam as afirmações centrais, não há problema material identificado e a ficha explicita limites relevantes.
- **Bloqueado:** falta fonte para afirmação central, a fonte contradiz ou não sustenta o texto, há risco não mitigado, ou a simulação pode induzir uma conclusão científica enganadora.
- **Requer especialista:** a evidência é ambígua, controversa, ou a avaliação de segurança/correção ultrapassa o que pode ser confirmado na revisão disponível.

Não substituas uma fonte insuficiente por uma formulação mais confiante. Propõe a correção ou simplificação necessária e pede decisão/revisão humana quando não for possível resolver com evidência verificável.

## Registo do resultado

No resumo do trabalho ou pull request, regista:

- Ficha e afirmações principais revistas.
- Referências consultadas e afirmações que sustentam.
- Questões de segurança, limites ou lacunas encontrados.
- Resultado: aprovado para revisão editorial, bloqueado ou requer especialista.
- Testes/verificações técnicas executados e respetivo resultado.

Este skill orienta uma revisão assistida; não é certificação científica nem é acionado automaticamente pelo Git. Se a validação tiver de ser obrigatória por política, configurar um processo automatizado para os controlos verificáveis e exigir a aprovação humana adequada no pull request.
