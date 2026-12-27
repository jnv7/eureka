import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import type { ComponentDefinition } from '../../lib/components';

/** Catálogo explícito: só os componentes aqui registados podem ser usados nas fichas. */
export const registry: Record<string, ComponentDefinition<AstroComponentFactory>> = {};
