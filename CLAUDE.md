# Eureka

## Objetivo e público

Eureka é uma coleção crescente de fichas de ciências para pré-adolescentes e adolescentes. Cada conteúdo deve convidar a experimentar e descobrir; a explicação científica vem depois da atividade e não a substitui. Usar linguagem clara, respeitosa e adequada a estas idades, sem tom infantilizado.

O idioma inicial é português europeu (pt-PT). Organizar os conteúdos de modo a permitir traduções futuras sem duplicar a apresentação ou misturar idiomas na mesma ficha.

## Princípios editoriais

- Favorecer experiências práticas, acessíveis e seguras, com passos curtos e resultados que possam ser observados.
- Explicar o fenómeno com rigor, sem sobrecarregar a ficha com teoria nem apresentar simplificações como verdades absolutas.
- Tratar segurança como parte da experiência: indicar riscos, materiais e supervisão adulta necessária; não propor atividades perigosas.
- Usar apenas imagens e outros recursos com licença livre verificável que permita a publicação e redistribuição no site. Registar sempre a origem e a licença de cada recurso externo.
- Manter uma identidade visual e uma estrutura consistentes entre todas as fichas.
- Manter conteúdos separados da apresentação para que acrescentar ou traduzir uma ficha não exija duplicar a página ou os estilos.

## Níveis de complexidade

Usar três níveis para descrever o tipo de esforço da atividade, não a inteligência, o valor ou a idade de quem a faz. A proposta inicial, sujeita a validação editorial, é:

- **Explorar:** uma pergunta direta, poucos passos, materiais simples e uma observação imediata.
- **Investigar:** comparar condições, repetir tentativas ou registar observações para identificar padrões.
- **Aprofundar:** combinar ideias, planear uma investigação ou interpretar resultados menos óbvios.

Não exigir que se comece pelo primeiro nível nem associar níveis a idades fixas. A descrição da ficha deve tornar o esforço previsível sem apresentar nenhum nível como mau ou assustador.

## Fichas e interface

- Começar com um modelo editorial curto, não com um formulário rígido. Para cada ficha, incluir título, tema, nível, pergunta ou objetivo, materiais quando aplicável, passos, o que observar, explicação científica e referências que sustentem as afirmações centrais.
- Guardar cada ficha como Markdown com frontmatter validado por schema. Usar um identificador estável; gerar o URL a partir do identificador/caminho, em vez de manter um URL manual sujeito a divergências.
- Referenciar componentes técnicos pelo identificador e configuração declarativa. O componente apresenta o desafio; o Markdown mantém a narrativa e a explicação científica.
- Organizar cada componente como módulo autocontido e previsível, com ponto de entrada, interface, lógica, testes, traduções da interface, configuração/schema e README. Usar um registo explícito de componentes, em vez de descoberta ou execução arbitrária de plugins.
- Manter as traduções editoriais em ficheiros separados por idioma, ligados pelo identificador da ficha. Partilhar a apresentação e os componentes entre idiomas; localizar os textos de interface em recursos de tradução e não duplicar o código.
- Convenção inicial para a implementação Astro: guardar fichas em `src/content/activities/<locale>/<slug>.md` e componentes em `src/components/activities/<component-id>/`.
- Cada pasta de componente deve usar nomes previsíveis: `Activity.astro` para a interface, `logic.ts` para lógica independente quando aplicável, `schema.ts` para configuração, `locales/<locale>.json` para traduções, `logic.test.ts` para testes da lógica e `README.md` para documentar o contrato e comportamento.
- No frontmatter ficam os dados da atividade (incluindo passos, o que observar e referências); o corpo Markdown é a explicação científica. O schema está em `src/content.config.ts` e os textos da interface do site em `src/i18n/locales/<locale>.json`. Os códigos de idioma nas pastas e ficheiros são em minúsculas (`pt-pt`).
- Registar componentes num catálogo explícito consumido pelo renderer das fichas. Cada ficha pode referir um ou mais IDs registados; a validação de build deve falhar perante IDs desconhecidos, configurações inválidas ou traduções obrigatórias em falta. Ajustar os nomes apenas se a implementação Astro exigir uma convenção nativa melhor, documentando a alteração.
- Incluir sempre avisos de segurança pertinentes; quando não houver cuidados especiais, não inventar um aviso só para preencher um campo.
- Duração, supervisão adulta, variantes, registo de resultados e créditos de recursos são metadados úteis, mas só precisam de aparecer quando relevantes.
- Construir páginas a partir de uma estrutura reutilizável e de conteúdo organizado em dados ou ficheiros simples; não criar uma implementação visual independente para cada experiência.
- A primeira ficha planeada é sobre a lotaria da hereditariedade. Distinguir claramente uma simulação de probabilidade da hereditariedade real e evitar sugerir que características humanas complexas são determinadas por um único sorteio ou gene.
- Ícones podem assinalar características úteis, como duração ou necessidade de supervisão. Definir um significado consistente, acompanhá-los de texto acessível e nunca depender apenas da cor.
- A interface web deve adaptar-se a telemóveis: texto legível, controlos fáceis de tocar e conteúdo utilizável sem interações exclusivas de rato.
- A navegação por nível e por tema pode crescer progressivamente; não construir menus ou filtros sem conteúdos suficientes para os justificar.

## Implementação e fluxo de trabalho

- Astro é a tecnologia escolhida para o site. Usar as funcionalidades nativas de conteúdo, rotas, componentes e localização do Astro sempre que resolvam o requisito sem configuração ou dependências adicionais; manter o projeto estático e evitar integrações que não sejam necessárias.
- O repositório está no GitHub e o site destina-se ao GitHub Pages.
- Suportar publicação num caminho de projeto do GitHub Pages; não assumir alojamento na raiz do domínio.
- Cada desenvolvimento deve começar numa branch própria, criada a partir da branch principal atualizada. Usar prefixos claros como `feat/`, `fix/` ou `docs/`; integrar alterações através de pull request, sem desenvolver diretamente na branch principal.
- A documentação técnica deve estar atualizada antes de um pull request ser integrado. Na descrição do PR, indicar as alterações de documentação feitas ou justificar concretamente por que a alteração não afeta a documentação técnica.
- Incluir testes automáticos quando forem úteis para verificar o comportamento alterado, prevenir regressões ou validar a publicação. Executar os testes relevantes antes do merge; se não houver teste razoável para a alteração, explicar porquê no PR.
- Antes de criar um commit que altere ou acrescente conteúdo científico, executar o skill de validação científica/editorial. O skill é uma revisão orientada pelo agente, não um hook Git automático; não afirmar que foi executado se não o foi. Os testes automáticos verificam estrutura e comportamento, mas não substituem a avaliação científica das fontes.
- Manter simples e documentado o processo de acrescentar fichas e publicar alterações.

## Decisões por fechar

- Confirmar os nomes propostos para os níveis e os respetivos critérios editoriais.
- Definir regras de segurança mais específicas, se necessário, e os ícones iniciais.
- Direção visual inicial: cores e tipografia em `src/styles/global.css` (roxo e amarelo, fontes do sistema, modo escuro), ilustrações SVG originais e pouco texto, com detalhes e referências recolhidos.
- Confirmar a convenção de pastas ao iniciar a implementação Astro.
- Decidir quando a navegação por tema e nível, pesquisa, impressão e traduções justificam entrar na interface.

Enquanto estas decisões não estiverem tomadas, preservar a simplicidade e evitar pressupostos difíceis de reverter.
