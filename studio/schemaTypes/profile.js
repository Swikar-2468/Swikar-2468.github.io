export default {
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Name' },
    { name: 'role', type: 'string', title: 'Role' },
    { name: 'bio', type: 'text', title: 'Bio' },
    { name: 'email', type: 'string', title: 'Email' },
    { name: 'github', type: 'url', title: 'GitHub URL' },
    { name: 'linkedin', type: 'url', title: 'LinkedIn URL' },
    { name: 'education', type: 'string', title: 'Education' },
    { name: 'location', type: 'string', title: 'Location' },
    { name: 'photo', type: 'image', title: 'Profile Photo' },
  ]
}