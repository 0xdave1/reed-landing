import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * User guide navigation. Developer documentation lives in a separate docs
 * instance (see sidebars.developers.ts) so the two audiences never mix.
 * The order mirrors the product: Prepare → Position → Perform.
 */
const sidebars: SidebarsConfig = {
  guideSidebar: [
    {type: 'doc', id: 'index', label: 'Welcome to REED'},
    {
      type: 'category',
      label: 'Getting started',
      collapsible: false,
      items: ['getting-started/install', 'getting-started/tour', 'getting-started/first-take'],
    },
    {
      type: 'category',
      label: 'Scripts · Prepare',
      collapsible: false,
      items: ['scripts/writing', 'scripts/library', 'scripts/sample-script'],
    },
    {
      type: 'category',
      label: 'Studio · Position & Perform',
      collapsible: false,
      items: [
        'studio/setup',
        'studio/reading-studio',
        'studio/android-overlay',
        'studio/camera-studio',
        'studio/review',
      ],
    },
    {
      type: 'category',
      label: 'Settings',
      collapsible: false,
      items: ['settings/reference'],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsible: false,
      items: ['reference/design-reference', 'reference/faq', 'reference/glossary'],
    },
  ],
};

export default sidebars;
