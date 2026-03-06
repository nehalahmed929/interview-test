'use client';

import { forwardRef } from 'react';
import { InputFieldProps } from './types';
import styles from './InputField.module.css';

/* forwardRef so a parent form can focus programmatically */
const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, id, className = '', ...rest }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className={`${styles.wrapper} ${error ? styles.hasError : ''} ${className}`}>
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={styles.input}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...rest}
        />
        {error && (
          <span id={`${inputId}-error`} className={styles.error} role="alert">
            {error}
          </span>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';
export default InputField;