import { createElement } from 'react';

const GlassCard = ({
  as: Element = 'div',
  variant = 'primary',
  className = '',
  children,
  ...props
}) => createElement(Element, {
  className: `ui-card ui-card--${variant} glass-surface ${className}`.trim(),
  ...props,
}, children);

export default GlassCard;
