import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export const Places: CollectionConfig = {
  slug: 'places',
  access: {
    admin: () => false,
    create: () => false,
    delete: () => false,
    read: () => true,
    update: () => false,
  },
  admin: {
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'categories',
      type: 'array',
      fields: [
        {
          name: 'catergory',
          type: 'text',
          required: true,
        },
      ],
      required: true,
    },
    {
      name: 'description',
      type: 'text',
      required: true,
    },
    {
      name: 'location',
      type: 'point',
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
  ],
  timestamps: true,
}
