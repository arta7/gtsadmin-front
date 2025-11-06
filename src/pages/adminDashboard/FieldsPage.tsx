// FieldsPage.jsx
import React from 'react';
import axios from './axiosConfig';
import DynamicCrudPage from './DynamicCrudPage';

export const fieldsLoader = async () => {
  try {
    const response = await axios.get('/api/fields');
    return response.data;
  } catch (error) {
    console.error('Error loading fields:', error);
    throw error;
  }
};

const fieldsServices = {
  list: '/api/fields',
  base: '/api/fields',
  delete: '/api/fields'
};

const fieldsColumns = [
  {
    accessorKey: 'name',
    header: 'نام فیلد',
    enableColumnFilter: true,
    enableSorting: true
  },
  {
    accessorKey: 'code',
    header: 'کد',
    enableColumnFilter: true
  },
  {
    accessorKey: 'dataType',
    header: 'نوع داده',
    enableColumnFilter: true
  },
  {
    accessorKey: 'description',
    header: 'توضیحات'
  },
  {
    accessorKey: 'isActive',
    header: 'فعال',
    meta: { type: 'boolean' },
    enableColumnFilter: true
  }
];

const fieldsFormConfig = {
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'نام فیلد',
      rules: { required: "نام فیلد الزامی است" },
      grid: { xs: 12, md: 6 }
    },
    {
      name: 'code',
      type: 'text',
      label: 'کد',
      rules: { required: "کد الزامی است" },
      grid: { xs: 12, md: 6 }
    },
    {
      name: 'dataType',
      type: 'text',
      label: 'نوع داده',
      rules: { required: "نوع داده الزامی است" },
      grid: { xs: 12, md: 6 }
    },
    {
      name: 'description',
      type: 'text',
      label: 'توضیحات',
      grid: { xs: 12, md: 6 }
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'فعال',
      grid: { xs: 12, md: 6 }
    }
  ]
};

const createField = () => ({ 
  name: '', 
  code: '', 
  dataType: '', 
  description: '', 
  isActive: true 
});

export default function FieldsPage() {
  return (
    <DynamicCrudPage
      title="مدیریت فیلدها"
      columns={fieldsColumns}
      services={fieldsServices}
      formConfig={fieldsFormConfig}
      createDefault={createField}
    />
  );
}