# `eye-colour`

Árvore genealógica (avós, pais, filho ou filha) e lotaria com dois dados sobre a cor dos olhos.

- **Configuração:** nenhuma (`config: {}`).
- **Privacidade:** tudo corre no navegador; nada é guardado nem enviado.

## O modelo do jogo

É uma simplificação: os números **não são dados científicos**, foram escolhidos para a atividade.

| Cor dos olhos | Faces castanhas | Faces verdes | Faces azuis |
| --- | --- | --- | --- |
| Castanhos | 4 | 1 | 1 |
| Verdes | 0 | 4 | 2 |
| Azuis | 0 | 1 | 5 |

- Ao juntar as duas faces, castanho ganha a verde e verde ganha a azul.
- Nenhum dado dá sempre a mesma cor.
- No jogo, pais sem olhos castanhos não têm filhos de olhos castanhos; na vida real pode acontecer, e a ficha explica-o.
- Na árvore, o dado de cada progenitor é metade o da sua cor e um quarto o de cada avô ou avó.
- As percentagens dos pais resultam de lançar os dados dos avós.
- A lotaria usa apenas a cor dos pais, por isso pode dar valores diferentes dos da árvore.
