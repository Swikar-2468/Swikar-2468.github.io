export default {
  name: 'skills',
  title: 'Skills',
  type: 'document',
  fields: [
    { name: 'aiml', type: 'array', title: 'AI/ML', of: [{ type: 'string' }] },
    { name: 'data', type: 'array', title: 'Data', of: [{ type: 'string' }] },
    { name: 'programming', type: 'array', title: 'Programming', of: [{ type: 'string' }] },
    { name: 'tools', type: 'array', title: 'Tools', of: [{ type: 'string' }] },
  ]
}