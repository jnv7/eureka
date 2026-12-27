# Contribuir

## Branches e pull requests

- Cria uma branch para cada desenvolvimento, a partir da branch principal atualizada. Usa um prefixo claro, por exemplo `feat/`, `fix/` ou `docs/`.
- Não desenvolvas diretamente na branch principal. Integra alterações através de pull request.
- Antes de pedir integração, atualiza a documentação técnica afetada. Se concluíres que não é afetada, explica essa decisão no pull request. Usa o template em `.github/PULL_REQUEST_TEMPLATE.md`.
- Executa os testes automáticos relevantes. Quando não existir um teste adequado, descreve a verificação alternativa e a razão.
- Antes de criar um commit que altere conteúdo científico, executa o skill `.claude/skills/validar-conteudo-cientifico/SKILL.md` e regista o resultado no resumo do commit ou pull request.

## Aplicação da política

O template e estas instruções documentam o processo, mas não bloqueiam por si só a integração. Para exigir pull requests e verificações aprovadas antes do merge, os administradores devem configurar regras de proteção da branch principal no GitHub. Qualquer verificação automática definida como obrigatória também tem de ser selecionada nessas regras.

O skill de validação é um procedimento assistido pelo agente e não é acionado automaticamente por `git commit`. Se for necessário impedir commits sem validação, acrescentar uma verificação automatizada/hook apropriado e/ou exigir uma verificação de CI no GitHub; a revisão de sustentação científica continua a exigir julgamento humano.
