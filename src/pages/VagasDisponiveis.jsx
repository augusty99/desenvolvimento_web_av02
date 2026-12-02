import { useState } from 'react';
import VagaBox from '../components/VagaBox';
import { useVagas } from '../viewmodels/VagasContext';
import { TOTAL_VAGAS } from '../models/vaga';

export default function VagasDisponiveis() {
  const { todasAsVagas, vagasDisponiveis } = useVagas();
  const [mostrarOcupadas, setMostrarOcupadas] = useState(false);

  const exibidas = mostrarOcupadas ? todasAsVagas : todasAsVagas.filter((v) => !v.reserva);

  return (
    <section>
      <h1>Vagas disponíveis</h1>
      <p className="resumo">
        {vagasDisponiveis.length} de {TOTAL_VAGAS} vagas livres. Toque em uma vaga para reservá-la.
      </p>

      <label className="opcao">
        <input
          type="checkbox"
          checked={mostrarOcupadas}
          onChange={(e) => setMostrarOcupadas(e.target.checked)}
        />
        Mostrar também as vagas ocupadas
      </label>

      {exibidas.length === 0 ? (
        <p className="vazio">Todas as vagas estão ocupadas.</p>
      ) : (
        <div className="patio">
          {exibidas.map((v) => (
            <VagaBox key={v.numero} numero={v.numero} reserva={v.reserva} />
          ))}
        </div>
      )}
    </section>
  );
}
