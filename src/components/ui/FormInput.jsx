import { createElement, forwardRef, useId } from 'react';

const FormInput = forwardRef(function FormInput({
  as: Element = 'input',
  id,
  label,
  hint,
  error,
  required = false,
  className = '',
  ...props
}, ref) {
  const generatedId = useId();
  const controlId = id ?? `field-${generatedId}`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [hintId, errorId, props['aria-describedby']].filter(Boolean).join(' ') || undefined;

  return (
    <div className="ui-field">
      <label className="ui-field__label" htmlFor={controlId}>
        {label}
        {required && <span className="ui-field__required" aria-hidden="true"> *</span>}
      </label>
      {createElement(Element, {
        ...props,
        ref,
        id: controlId,
        className: `ui-field__control ${error ? 'ui-field__control--error' : ''} ${className}`.trim(),
        required,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': describedBy,
      })}
      {hint && <p className="ui-field__hint" id={hintId}>{hint}</p>}
      {error && <p className="ui-field__error" id={errorId} role="alert">{error}</p>}
    </div>
  );
});

export default FormInput;
