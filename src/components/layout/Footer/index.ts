import { FooterMinimal } from './layouts/FooterMinimal/FooterMinimal';
import { FooterMinimalDefaults } from './layouts/FooterMinimal/FooterMinimal.defaults';
import { FooterMultiColumn } from './layouts/FooterMultiColumn/FooterMultiColumn';
import { FooterMultiColumnDefaults } from './layouts/FooterMultiColumn/FooterMultiColumn.defaults';

export const FooterLayouts = {
  minimal: { component: FooterMinimal, defaults: FooterMinimalDefaults },
  'multi-column': { component: FooterMultiColumn, defaults: FooterMultiColumnDefaults },
} as const;

export type FooterLayoutKey = keyof typeof FooterLayouts;
