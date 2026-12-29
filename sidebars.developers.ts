import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * Developer guide navigation. Powers the separate `developers` docs plugin
 * instance mounted at /developers — how the REED docs site is built.
 */
const sidebars: SidebarsConfig = {
  developersSidebar: [
    {type: 'doc', id: 'index', label: 'Overview'},
    {
      type: 'category',
      label: 'Build',
      collapsible: false,
      items: ['local-development', 'architecture'],
    },
    {
      type: 'category',
      label: 'Design system',
      collapsible: false,
      items: ['design-system', 'components'],
    },
    {
      type: 'category',
      label: 'Authoring',
      collapsible: false,
      items: ['writing-docs', 'media'],
    },
    {
      type: 'category',
      label: 'Process',
      collapsible: false,
      items: ['contributing'],
    },
  ],
};

export default sidebars;
