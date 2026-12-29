import { createElement } from 'react';

function surface(variant, defaultElement = 'div') {
  return function GlassSurface({ as = defaultElement, className = '', children, ...props }) {
    return createElement(as, { className: `glass-surface glass-surface--${variant} ${className}`.trim(), ...props }, children);
  };
}

export const GlassPanel = surface('panel');
export const GlassWidget = surface('widget');
export const GlassModal = surface('modal', 'section');
export const GlassTooltip = surface('tooltip', 'span');
