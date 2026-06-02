import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'jc502ubk',  // from sanity.config.js
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
})