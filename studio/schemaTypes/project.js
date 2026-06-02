export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Name' },
    { name: 'shortDescription', type: 'text', title: 'Short Description' },
    { name: 'featured', type: 'boolean', title: 'Featured' },
    { name: 'problem', type: 'text', title: 'Problem' },
    { name: 'dataset', type: 'text', title: 'Dataset' },
    { name: 'approach', type: 'text', title: 'Approach' },
    { name: 'models', type: 'array', title: 'Models', of: [{ type: 'string' }] },
    { name: 'tools', type: 'array', title: 'Tools', of: [{ type: 'string' }] },
    { name: 'results', type: 'text', title: 'Results' },
    { name: 'github', type: 'url', title: 'GitHub URL' },
    { name: 'image', type: 'image', title: 'Project Image' },
    {
      name: 'metrics', type: 'object', title: 'Metrics',
      fields: [
        { name: 'accuracy', type: 'string' },
        { name: 'f1Score', type: 'string' },
        { name: 'recall', type: 'string' },
      ]
    },
  ]
}