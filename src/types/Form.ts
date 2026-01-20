import type { ReactNode } from 'react';
import type { Control, FieldErrors } from 'react-hook-form';
import type { LoginFormValues } from '../schemas/authSchema';

export interface IFormField {
  name: keyof LoginFormValues;
  control: Control<LoginFormValues>;
  errors: FieldErrors<LoginFormValues>;
  label: string;
  placeholder: string;
  type: string;
  startIcon: React.ElementType;
  endAdornment?: ReactNode;
  labelRight?: ReactNode;
}
