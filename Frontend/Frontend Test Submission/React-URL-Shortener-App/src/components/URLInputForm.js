import React from 'react';
import { TextField } from '@mui/material';
import { validateUrl } from '../utils/urlUtils';

const URLInputForm = ({
  label = 'URL',
  value,
  onChange,
  error,
  helperText,
  required = false,
  fullWidth = true,
  ...props
}) => {
  const handleChange = (e) => {
    const newValue = e.target.value;
    onChange(newValue);
  };

  const isValid = value ? validateUrl(value) : true;
  const hasError = error || (value && !isValid);

  return (
    <TextField
      label={label}
      value={value}
      onChange={handleChange}
      error={hasError}
      helperText={hasError ? (error || 'Invalid URL') : helperText}
      required={required}
      fullWidth={fullWidth}
      {...props}
    />
  );
};

export default URLInputForm;