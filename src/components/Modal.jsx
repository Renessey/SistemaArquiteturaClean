import { useEffect } from 'react';

export function Modal({ isOpen, title, children, onClose, size = 'md' }) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={onClose}
    >
      <div
        className={`modal-content ${sizeClasses[size]} modal-content--enhanced`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-header-title">
            <h2 className="modal-title">{title}</h2>
          </div>

          <button
            onClick={onClose}
            className="modal-close"
            aria-label="Fechar"
            title="Fechar"
            type="button"
          >
            <span aria-hidden>×</span>
          </button>
        </div>

        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

