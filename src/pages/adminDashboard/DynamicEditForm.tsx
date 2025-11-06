// DynamicEditForm.jsx
import * as React from 'react';
import { 
  Button, 
  Dialog, 
  DialogContent, 
  DialogActions, 
  Grid,
  Box,
  Typography
} from '@mui/material';
import { useForm } from "react-hook-form";
// import axios from 'axios';
import axios from './axiosConfig';
import { CheckboxControl } from '../../components/FormControl/CheckBoxControl';
import { TextFieldControl } from '../../components/FormControl/TextFieldControl';
import AsyncComboInput from '../../components/inputs/AsyncComboInput';

export default function DynamicEditForm({ 
  onClose, 
  open, 
  entity, 
  webService, 
  formConfig,
  title 
}) {
  const { 
    handleSubmit, 
    getValues, 
    formState: { errors, isSubmitting }, 
    control,
    reset,
    setValue
  } = useForm({
    defaultValues: entity || {}
  });

  React.useEffect(() => {
    if (open) {
      reset(entity || {});
    }
  }, [open, entity, reset]);

  const onCancel = () => {
    onClose(false);
  }

  const onSubmit = async (data) => {
    try {
      let response;
      const entityToSave = getValues();
      console.log('webService',entityToSave)
      
      if (entity?.id) {
        response = await axios.put(`${webService}/${entity.id}`, entityToSave);
      } else {
        response = await axios.post(`${webService}`, entityToSave);
      }
      
      onClose(true, response.data);
    } catch (error) {
      console.error('Error saving entity:', error);
      onClose(false, null, error);
    }
  }

  const renderField = (field) => {
    const commonProps = {
      name: field.name,
      control: control,
      label: field.label,
      margin: "dense" as const,
      rules: field.rules,
      required: field.rules?.required,
      errors: errors,
      fullWidth: true
    };

    switch (field.type) {
      case 'text':
        return <TextFieldControl {...commonProps} />;
      
      case 'number':
        return <TextFieldControl {...commonProps} type="number" />;
      
      case 'checkbox':
        return <CheckboxControl {...commonProps} />;
      
      case 'async-combo':
        return (
          <AsyncComboInput
            {...commonProps}
            url={field.url}
            getOptionLabel={field.getOptionLabel}
            variant='outlined'
          />
        );
      
      default:
        return <TextFieldControl {...commonProps} />;
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onCancel}
      maxWidth="md"
      fullWidth
    >
      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <DialogContent>
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
          
          <Grid container spacing={2}>
            {formConfig.fields.map((field, index) => (
              <Grid 
                key={field.name} 
                item 
                xs={field.grid?.xs || 12} 
                md={field.grid?.md || 6}
              >
                {renderField(field)}
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button 
            type="submit" 
            variant="contained" 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'در حال ثبت...' : 'ثبت'}
          </Button>
          <Button 
            onClick={onCancel} 
            variant="outlined"
            disabled={isSubmitting}
          >
            انصراف
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}