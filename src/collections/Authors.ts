import { CollectionConfig } from "payload";


const Authors: CollectionConfig = {
    slug: 'authors',
    auth: true,
    admin: {
       useAsTitle: 'name'
    },
    access: {
        read: () => true,
    },
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
        },
        {
            name: 'slug',
            type: 'text',
            unique: true,
            admin: {
                description: 'Identifiant unique et lisible dans l\'URL (e.g., paul-dupont).'
            }
        },
        {
            name: 'bio',
            type: 'richText',
        },
        {
            name: 'avatar',
            type: 'relationship',
            relationTo: 'media',
        },
    ],
};

export default Authors;