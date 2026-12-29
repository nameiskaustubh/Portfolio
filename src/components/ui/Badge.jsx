const Badge = ({ children, variant = 'neutral', className = '', ...props }) => (
  <span className={`ui-badge ui-badge--${variant} ${className}`.trim()} {...props}>
    {children}
  </span>
);

export default Badge;
