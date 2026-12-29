import { createElement } from 'react';

const Container = ({ as: Element = 'div', size = 'content', className = '', children, ...props }) =>
  createElement(Element, {
    className: `ui-container ui-container--${size} ${className}`.trim(),
    ...props,
  }, children);

export default Container;
