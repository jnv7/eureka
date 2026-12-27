import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import type { ComponentDefinition } from '../../lib/components';
import EyeColour from './eye-colour/Activity.astro';
import eyeColourPtPt from './eye-colour/locales/pt-pt.json';
import { configSchema as eyeColourSchema } from './eye-colour/schema';

/** Catálogo explícito: só os componentes aqui registados podem ser usados nas fichas. */
export const registry: Record<string, ComponentDefinition<AstroComponentFactory>> = {
  'eye-colour': {
    Component: EyeColour,
    configSchema: eyeColourSchema,
    locales: { 'pt-pt': eyeColourPtPt },
  },
};
