import { Link } from 'react-router-dom';

const Button = ({
  children,
  href,
  to,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
  onClick,
  ...props
}) => {
  const classes = `ui-button ui-button--${variant} ui-button--${size} ${className}`.trim();

  if (to) {
    if (disabled) {
      return <span className={classes} aria-disabled="true" {...props}>{children}</span>;
    }

    return <Link className={classes} to={to} onClick={onClick} {...props}>{children}</Link>;
  }

  if (href) {
    if (disabled) {
      return (
        <span className={classes} aria-disabled="true" {...props}>
          {children}
        </span>
      );
    }

    return (
      <a className={classes} href={href} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
