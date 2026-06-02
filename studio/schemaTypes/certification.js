export default {
  name: 'certification',
  title: 'Certification',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Title' },
    { name: 'issuer', type: 'string', title: 'Issuer' },
    { name: 'year', type: 'string', title: 'Year' },
    { name: 'credentialUrl', type: 'url', title: 'Credential URL' },
  ]
}