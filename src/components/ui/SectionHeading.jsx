import { createElement } from 'react';

const SectionHeading = ({
  eyebrow,
  title,
  description,
  as: Heading = 'h2',
  align = 'left',
  className = '',
  titleId,
}) => (
  <header className={`ui-section-heading ui-section-heading--${align} ${className}`.trim()}>
    {eyebrow && <p className="ui-section-heading__eyebrow">{eyebrow}</p>}
    {createElement(Heading, { id: titleId, className: 'ui-section-heading__title' }, title)}
    {description && <p className="ui-section-heading__description">{description}</p>}
  </header>
);

export default SectionHeading;
