// Rótulo + controle + mensagem de erro, ligados por id para leitores de tela.
export default function Campo({ id, rotulo, erro, children }) {
  return (
    <div className={`campo${erro ? ' campo-erro' : ''}`}>
      <label htmlFor={id}>{rotulo}</label>
      {children}
      {erro && (
        <p className="erro" id={`${id}-erro`} role="alert">
          {erro}
        </p>
      )}
    </div>
  );
}
