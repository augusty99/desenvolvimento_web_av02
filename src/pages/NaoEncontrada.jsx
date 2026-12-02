import { Link } from 'react-router-dom';

export default function NaoEncontrada() {
  return (
    <section>
      <h1>Página não encontrada</h1>
      <p className="resumo">O endereço informado não existe.</p>
      <Link to="/vagas" className="botao botao-primario">Ir para as vagas</Link>
    </section>
  );
}
