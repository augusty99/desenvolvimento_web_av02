import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal';
import VagaTabela from '../components/VagaTabela';
import { useVagas } from '../viewmodels/VagasContext';
import { TOTAL_VAGAS } from '../models/vaga';

export default function ListarVagas() {
  const { vagas, remover } = useVagas();
  const [busca, setBusca] = useState('');
  const [paraRemover, setParaRemover] = useState(null);

  const filtradas = useMemo(() => {
    const termo = busca.trim().toLowerCase().replace('-', '');
    const ordenadas = [...vagas].sort((a, b) => a.numeroVaga - b.numeroVaga);
    if (!termo) return ordenadas;
    return ordenadas.filter((v) =>
      [v.placa, v.proprietario, v.modelo, v.cor, v.apartamento, `bloco ${v.bloco}`, `vaga ${v.numeroVaga}`]
        .join(' ')
        .toLowerCase()
        .includes(termo)
    );
  }, [vagas, busca]);

  function confirmarRemocao() {
    remover(paraRemover.id);
    setParaRemover(null);
  }

  return (
    <section>
      <h1>Vagas cadastradas</h1>
      <p className="resumo">
        {vagas.length} de {TOTAL_VAGAS} vagas ocupadas.
      </p>

      {vagas.length === 0 ? (
        <div className="vazio">
          <p>Nenhuma reserva cadastrada ainda.</p>
          <Link to="/cadastro" className="botao botao-primario">Cadastrar a primeira reserva</Link>
        </div>
      ) : (
        <>
          <div className="busca">
            <label htmlFor="busca">Buscar reserva</label>
            <input
              id="busca"
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Placa, proprietário, modelo, bloco…"
            />
          </div>

          {filtradas.length === 0 ? (
            <p className="vazio">Nenhuma reserva encontrada para “{busca}”.</p>
          ) : (
            <VagaTabela vagas={filtradas} onRemover={setParaRemover} />
          )}
        </>
      )}

      {paraRemover && (
        <Modal
          titulo="Remover reserva?"
          onClose={() => setParaRemover(null)}
          acoes={
            <>
              <button type="button" className="botao" onClick={() => setParaRemover(null)}>
                Cancelar
              </button>
              <button type="button" className="botao botao-perigo-cheio" onClick={confirmarRemocao}>
                Remover reserva
              </button>
            </>
          }
        >
          <p>
            A vaga {paraRemover.numeroVaga} de {paraRemover.proprietario} (placa{' '}
            {paraRemover.placa}) voltará a ficar disponível.
          </p>
        </Modal>
      )}
    </section>
  );
}
