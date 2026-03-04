'use client';

import { useState, useCallback } from 'react';

export type ValidationRule<T> = {
  required?: boolean;
  pattern?: RegExp;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  custom?: (value: T) => string | undefined;
  message?: string;
};

export type ValidationRules<T> = {
  [K in keyof T]?: ValidationRule<T[K]>;
};

export function useFormValidation<T extends Record<string, any>>(
  initialValues: T,
  validationRules: ValidationRules<T>
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = useCallback(
    (name: keyof T, value: any): string | undefined => {
      const rules = validationRules[name];
      if (!rules) return undefined;

      // Required validation
      if (rules.required && (!value || (typeof value === 'string' && !value.trim()))) {
        return rules.message || `${String(name)} 是必填项`;
      }

      if (!value) return undefined;

      // Pattern validation
      if (rules.pattern && !rules.pattern.test(value)) {
        return rules.message || `${String(name)} 格式不正确`;
      }

      // Min/Max length validation
      if (rules.minLength && typeof value === 'string' && value.length < rules.minLength) {
        return rules.message || `至少需要 ${rules.minLength} 个字符`;
      }

      if (rules.maxLength && typeof value === 'string' && value.length > rules.maxLength) {
        return rules.message || `最多 ${rules.maxLength} 个字符`;
      }

      // Min/Max value validation
      if (rules.min !== undefined && Number(value) < rules.min) {
        return rules.message || `最小值为 ${rules.min}`;
      }

      if (rules.max !== undefined && Number(value) > rules.max) {
        return rules.message || `最大值为 ${rules.max}`;
      }

      // Custom validation
      if (rules.custom) {
        return rules.custom(value);
      }

      return undefined;
    },
    [validationRules]
  );

  const validateAll = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof T, string>> = {};

    for (const name in validationRules) {
      const error = validateField(name as keyof T, values[name as keyof T]);
      if (error) {
        newErrors[name as keyof T] = error;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [values, validationRules, validateField]);

  const handleChange = useCallback(
    (name: keyof T) => (value: any) => {
      setValues((prev) => ({ ...prev, [name]: value }));

      // Validate field if it has been touched
      if (touched[name]) {
        const error = validateField(name, value);
        setErrors((prev) => ({
          ...prev,
          [name]: error,
        }));
      }
    },
    [touched, validateField]
  );

  const handleBlur = useCallback(
    (name: keyof T) => () => {
      setTouched((prev) => ({ ...prev, [name]: true }));
      const error = validateField(name, values[name]);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    },
    [values, validateField]
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  const handleSubmit = useCallback(
    async (onSubmit: (values: T) => void | Promise<void>) => {
      setIsSubmitting(true);
      const isValid = validateAll();

      if (isValid) {
        try {
          await onSubmit(values);
        } catch (error) {
          console.error('Form submission error:', error);
        }
      }

      setIsSubmitting(false);
      return isValid;
    },
    [values, validateAll]
  );

  return {
    values,
    errors,
    touched,
    isSubmitting,
    setValues,
    setErrors,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    validateField,
    validateAll,
  };
}

// 预定义的验证规则
export const validationRules = {
  required: (message?: string): ValidationRule<any> => ({
    required: true,
    message,
  }),

  email: (message?: string): ValidationRule<string> => ({
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: message || '请输入有效的邮箱地址',
  }),

  url: (message?: string): ValidationRule<string> => ({
    pattern: /^https?:\/\/.+/,
    message: message || '请输入有效的 URL',
  }),

  minLength: (min: number, message?: string): ValidationRule<string> => ({
    minLength: min,
    message: message || `至少需要 ${min} 个字符`,
  }),

  maxLength: (max: number, message?: string): ValidationRule<string> => ({
    maxLength: max,
    message: message || `最多 ${max} 个字符`,
  }),

  pattern: (regex: RegExp, message?: string): ValidationRule<string> => ({
    pattern: regex,
    message,
  }),

  custom: (fn: (value: any) => string | undefined, message?: string): ValidationRule<any> => ({
    custom: fn,
    message,
  }),
};
