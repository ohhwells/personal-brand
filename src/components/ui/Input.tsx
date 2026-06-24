import { cn } from '@/lib/utils';

interface InputProps {
  name: string;
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'textarea';
  required?: boolean;
  className?: string;
}

export function Input({ name, label, placeholder, type = 'text', required, className }: InputProps) {
  const control =
    type === 'textarea' ? (
      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        required={required}
        rows={5}
        className={cn('input', 'input--textarea', className)}
      />
    ) : (
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className={cn('input', className)}
      />
    );

  if (!label) return control;

  return (
    <div className="field">
      <label htmlFor={name} className="field-label">
        {label}
      </label>
      {control}
    </div>
  );
}
