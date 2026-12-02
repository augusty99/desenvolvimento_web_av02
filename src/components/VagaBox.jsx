import { Link } from 'react-router-dom';
import { formatarPlaca } from '../models/vaga';

// Uma baia do estacionamento: livre (link para reservar) ou ocupada.
export default function VagaBox({ numero, reserva }) {
  if (reserva) {
    return (
      <div className="baia baia-ocupada" aria-label={`Vaga ${numero} ocupada`}>
        <span className="baia-numero">{numero}</span>
        <span className="baia-info">{formatarPlaca(reserva.placa)}</span>
      </div>
    );
  }
  return (
    <Link
      to={`/cadastro?vaga=${numero}`}
      className="baia baia-livre"
      aria-label={`Vaga ${numero} livre. Reservar`}
    >
      <span className="baia-numero">{numero}</span>
      <span className="baia-info">Reservar</span>
    </Link>
  );
}
