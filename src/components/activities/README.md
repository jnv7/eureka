# Componentes de atividade

Cada componente vive em `<component-id>/`:

| Ficheiro | Conteúdo |
| --- | --- |
| `Activity.astro` | Interface. Recebe as props `config` e `messages`. |
| `logic.ts` | Lógica independente, quando aplicável. |
| `logic.test.ts` | Testes da lógica. |
| `schema.ts` | Schema da configuração (`astro/zod`). |
| `locales/<locale>.json` | Textos da interface. |
| `README.md` | Contrato e comportamento. |

Para ficar disponível, regista-o em `registry.ts`:

```ts
import Activity from './<component-id>/Activity.astro';
import { configSchema } from './<component-id>/schema';
import ptPt from './<component-id>/locales/pt-pt.json';

export const registry = {
  '<component-id>': { Component: Activity, configSchema, locales: { 'pt-pt': ptPt } },
};
```

O build falha se uma ficha referir um ID desconhecido, tiver uma configuração inválida ou se faltar a tradução do componente.
