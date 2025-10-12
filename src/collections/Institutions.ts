import type { CollectionConfig } from 'payload'

export const Institutions: CollectionConfig = {
  slug: 'institutions',
  timestamps: true, // Enable createdAt and updatedAt timestamps
  labels: {
    singular: {
      en: 'Institution',
      ar: 'مؤسسة',
    },
    plural: {
      en: 'Institutions',
      ar: 'المؤسسات',
    },
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'email', 'updatedAt'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      localized: true,
      label: {
        en: 'Institution Name',
        ar: 'اسم المؤسسة',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      label: {
        en: 'Description',
        ar: 'الوصف',
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      label: {
        en: 'Institution Type',
        ar: 'نوع المؤسسة',
      },
      options: [
        {
          label: {
            en: 'University',
            ar: 'جامعة',
          },
          value: 'university',
        },
        {
          label: {
            en: 'Academy',
            ar: 'أكاديمية',
          },
          value: 'academy',
        },
        {
          label: {
            en: 'Training Center',
            ar: 'مركز تدريب',
          },
          value: 'training_center',
        },
        {
          label: {
            en: 'Online Platform',
            ar: 'منصة إلكترونية',
          },
          value: 'online_platform',
        },
        {
          label: {
            en: 'Corporate',
            ar: 'شركة',
          },
          value: 'corporate',
        },
        {
          label: {
            en: 'Other',
            ar: 'أخرى',
          },
          value: 'other',
        },
      ],
      defaultValue: 'training_center',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: {
        en: 'Logo',
        ar: 'الشعار',
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'contact',
      type: 'group',
      label: {
        en: 'Contact Information',
        ar: 'معلومات الاتصال',
      },
      fields: [
        {
          name: 'email',
          type: 'email',
          label: {
            en: 'Email',
            ar: 'البريد الإلكتروني',
          },
        },
        {
          name: 'phone',
          type: 'text',
          label: {
            en: 'Phone',
            ar: 'الهاتف',
          },
        },
        {
          name: 'website',
          type: 'text',
          label: {
            en: 'Website',
            ar: 'الموقع الإلكتروني',
          },
        },
      ],
    },
    {
      name: 'address',
      type: 'group',
      label: {
        en: 'Address',
        ar: 'العنوان',
      },
      fields: [
        {
          name: 'street',
          type: 'text',
          localized: true,
          label: {
            en: 'Street',
            ar: 'الشارع',
          },
        },
        {
          name: 'city',
          type: 'text',
          localized: true,
          label: {
            en: 'City',
            ar: 'المدينة',
          },
        },
        {
          name: 'state',
          type: 'text',
          localized: true,
          label: {
            en: 'State/Province',
            ar: 'المحافظة/الولاية',
          },
        },
        {
          name: 'country',
          type: 'text',
          localized: true,
          label: {
            en: 'Country',
            ar: 'الدولة',
          },
        },
        {
          name: 'postalCode',
          type: 'text',
          label: {
            en: 'Postal Code',
            ar: 'الرمز البريدي',
          },
        },
      ],
    },
    {
      name: 'location',
      type: 'point',
      label: {
        en: 'Geographic Location',
        ar: 'الموقع الجغرافي',
      },
    },
    {
      name: 'establishedDate',
      type: 'date',
      label: {
        en: 'Established Date',
        ar: 'تاريخ التأسيس',
      },
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    {
      name: 'accreditations',
      type: 'array',
      label: {
        en: 'Accreditations',
        ar: 'الاعتمادات',
      },
      labels: {
        singular: {
          en: 'Accreditation',
          ar: 'اعتماد',
        },
        plural: {
          en: 'Accreditations',
          ar: 'الاعتمادات',
        },
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          localized: true,
          label: {
            en: 'Accreditation Name',
            ar: 'اسم الاعتماد',
          },
        },
        {
          name: 'issuedBy',
          type: 'text',
          localized: true,
          label: {
            en: 'Issued By',
            ar: 'صادر عن',
          },
        },
        {
          name: 'issuedDate',
          type: 'date',
          label: {
            en: 'Issued Date',
            ar: 'تاريخ الإصدار',
          },
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      label: {
        en: 'Status',
        ar: 'الحالة',
      },
      options: [
        {
          label: {
            en: 'Active',
            ar: 'نشط',
          },
          value: 'active',
        },
        {
          label: {
            en: 'Inactive',
            ar: 'غير نشط',
          },
          value: 'inactive',
        },
        {
          label: {
            en: 'Pending',
            ar: 'قيد المراجعة',
          },
          value: 'pending',
        },
      ],
      defaultValue: 'active',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: {
        en: 'Slug',
        ar: 'الرابط',
      },
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
  ],
}
