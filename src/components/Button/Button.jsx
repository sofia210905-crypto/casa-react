import styles from './Button.module.css';

/**
 * Универсальная кнопка.
 * variant: 'brown' | 'sage'
 * as: можно передать Link, чтобы кнопка была ссылкой
 */
export default function Button({ as: Component = 'button', variant = 'brown', className = '', children, ...props }) {
  const typeProps = Component === 'button' ? { type: 'button' } : {};

  return (
    <Component className={`${styles.button} ${styles[variant]} ${className}`} {...typeProps} {...props}>
      {children}
    </Component>
  );
}
