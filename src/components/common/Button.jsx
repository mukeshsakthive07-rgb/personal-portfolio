import { Link } from 'react-router-dom';

export default function Button({
  children,
  to,
  variant = 'primary',
  className = '',
  ...props
}) {
  const variants = {
    primary: 'bg-purple-600 text-white hover:bg-secondary hover:text-background',
    secondary: 'border border-border bg-card text-white hover:border-primary',
    outline: 'border border-primary text-secondary hover:bg-primary hover:text-white',
  };

  const styles = `inline-flex items-center justify-center gap-2 rounded-button px-6 py-3 font-medium transition ${variants[variant]} ${className}`;

  if (to) {
    return <Link to={to} className={styles}>{children}</Link>;
  }

  return <button type="button" className={styles} {...props}>{children}</button>;
}
