import type { z } from 'astro/zod';

export interface ComponentDefinition<Renderer = unknown> {
  Component: Renderer;
  configSchema: z.ZodType;
  /** Textos da interface por idioma. */
  locales: Record<string, Record<string, string>>;
}

export interface ComponentReference {
  id: string;
  config: Record<string, unknown>;
}

/** Valida as referências de uma ficha. Lança um erro, o que faz falhar o build. */
export function resolveComponents<Renderer>(
  references: ComponentReference[],
  locale: string,
  registry: Record<string, ComponentDefinition<Renderer>>,
) {
  return references.map(({ id, config }) => {
    const definition = Object.hasOwn(registry, id) ? registry[id] : undefined;
    if (!definition) throw new Error(`Componente desconhecido: "${id}".`);

    const parsed = definition.configSchema.safeParse(config);
    if (!parsed.success) {
      throw new Error(`Configuração inválida em "${id}": ${parsed.error.message}`);
    }

    const messages = definition.locales[locale];
    if (!messages) throw new Error(`Componente "${id}" sem tradução para "${locale}".`);

    return { id, Component: definition.Component, config: parsed.data, messages };
  });
}
