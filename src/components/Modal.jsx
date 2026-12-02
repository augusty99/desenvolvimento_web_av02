import { useEffect, useRef } from 'react';

// Pop-up acessível: fecha com Esc ou clicando fora, e recebe foco ao abrir.
export default function Modal({ titulo, children, acoes, onClose }) {
  const caixa = useRef(null);
  const fechar = useRef(onClose);
  fechar.current = onClose;

  useEffect(() => {
    const aoTeclar = (e) => {
      if (e.key === 'Escape') fechar.current();
    };
    document.addEventListener('keydown', aoTeclar);
    caixa.current?.focus();
    return () => document.removeEventListener('keydown', aoTeclar);
  }, []);

  return (
    <div
      className="modal-fundo"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        tabIndex={-1}
        ref={caixa}
      >
        <h2 id="modal-titulo">{titulo}</h2>
        <div className="modal-corpo">{children}</div>
        <div className="modal-acoes">{acoes}</div>
      </div>
    </div>
  );
}
