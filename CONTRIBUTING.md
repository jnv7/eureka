# Contribuir

## Branches e pull requests

- Cria uma branch para cada desenvolvimento, a partir da branch principal atualizada. Usa um prefixo claro, por exemplo `feat/`, `fix/` ou `docs/`.
- Não desenvolvas diretamente na branch principal. Integra alterações através de pull request.
- Antes de pedir integração, atualiza a documentação técnica afetada. Se concluíres que não é afetada, explica essa decisão no pull request. Usa o template em `.github/PULL_REQUEST_TEMPLATE.md`.
- Executa os testes automáticos relevantes. Quando não existir um teste adequado, descreve a verificação alternativa e a razão.
- Antes de criar um commit que altere conteúdo científico, executa o skill `.claude/skills/validar-conteudo-cientifico/SKILL.md` e regista o resultado no resumo do commit ou pull request.

## Fichas de ciências

Para criar, rever ou traduzir uma ficha, segue `.claude/skills/criar-ficha-ciencia/SKILL.md`.

Cada ficha é um ficheiro `src/content/activities/pt-pt/<slug>.md` e fica publicada em `/fichas/<slug>/`. O schema está em `src/content.config.ts`:

| Campo | Obrigatório | Conteúdo |
| --- | --- | --- |
| `title`, `theme`, `question`, `observe` | sim | Texto. |
| `level` | sim | `explore` (Explorar), `investigate` (Investigar) ou `deepen` (Aprofundar). |
| `steps` | sim | Lista de passos. |
| `references` | sim | Lista de `{ claim, source, url? }`: cada afirmação e a fonte que a sustenta. |
| `materials`, `safety` | não | Listas; incluir só quando se aplicam. |
| `components` | não | Lista de `{ id, config }` com componentes registados (ver `src/components/activities/README.md`). |

O corpo em Markdown é a explicação científica, apresentada depois da atividade. Os campos em texto não interpretam Markdown. Executa `npm run check`, `npm test` e `npm run build` antes de abrir o pull request.

## Licença das contribuições

Ao contribuir, aceitas que o teu código seja publicado sob a licença MIT (`LICENSE`) e os teus conteúdos sob CC BY 4.0 (`LICENSE-CONTENT`).

## Aplicação da política

O template e estas instruções documentam o processo, mas não bloqueiam por si só a integração. Para exigir pull requests e verificações aprovadas antes da integração, os administradores devem configurar regras de proteção da branch principal no GitHub. Qualquer verificação automática definida como obrigatória também tem de ser selecionada nessas regras.

O skill de validação é um procedimento assistido pelo agente e não é acionado automaticamente por `git commit`. Se for necessário impedir commits sem validação, é preciso acrescentar uma verificação automatizada ou um hook apropriado e/ou exigir uma verificação de CI no GitHub; a revisão de sustentação científica continua a exigir julgamento humano.
