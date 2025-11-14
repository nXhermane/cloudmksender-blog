import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { CollectionConfig } from 'payload'
import { slugify } from 'payload/shared'

const Articles: CollectionConfig = {
  slug: 'articles',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'publishedDate', '_status'],
  },
  versions: {
    drafts: true,
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true
      return {
        _status: {
          equals: 'published',
        },
      }
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      required: true,
      index: true,
      admin: {
        description: "L'identifiant unique de l'article dans l'URL.",
      },
      hooks: {
        beforeValidate: [
          ({ value, data, operation }) => {
            if ((!value || value.trim() === '') && data?.title) {
              return slugify(data.title)
            }
            return value
          },
        ],
      },
    },
    {
      name: 'publishedDate',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'authors',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'thumbnail',
      type: 'relationship',
      relationTo: 'media',
      admin: {
        description: 'Image principale utilisée pour la vignette dans la liste des articles.',
        position: 'sidebar',
      },
    },
    {
      name: 'mainContent',
      type: 'richText',
      label: "Contenu Principal de l'Article",
      required: true,
      editor: lexicalEditor({
        admin: {
          placeholder: 'Saisir votre contenu ici...',
        },
      }),
    },
    {
      name: 'relatedArticles',
      type: 'array',
      label: 'Articles Connexes',
      minRows: 0,
      fields: [
        {
          name: 'article',
          type: 'relationship',
          relationTo: 'articles',
          required: true,
        },
      ],
    },
  ],
}

export default Articles
