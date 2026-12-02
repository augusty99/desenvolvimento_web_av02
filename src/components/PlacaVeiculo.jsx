import { formatarPlaca } from '../models/vaga';

export default function PlacaVeiculo({ placa, pequena = false }) {
  const texto = placa ? formatarPlaca(placa) : 'ABC-1D23';
  return (
    <span
      className={`placa${pequena ? ' placa-pequena' : ''}${placa ? '' : ' placa-vazia'}`}
      aria-label={placa ? `Placa ${texto}` : 'Placa ainda não informada'}
    >
      <span className="placa-faixa" aria-hidden="true">BRASIL</span>
      <span className="placa-texto">{texto}</span>
    </span>
  );
}
