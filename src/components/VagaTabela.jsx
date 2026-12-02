import PlacaVeiculo from './PlacaVeiculo';

export default function VagaTabela({ vagas, onRemover }) {
  return (
    <div className="tabela-rolagem">
      <table className="tabela">
        <thead>
          <tr>
            <th scope="col">Vaga</th>
            <th scope="col">Placa</th>
            <th scope="col">Proprietário</th>
            <th scope="col">Apartamento</th>
            <th scope="col">Veículo</th>
            <th scope="col"><span className="so-leitor">Ações</span></th>
          </tr>
        </thead>
        <tbody>
          {vagas.map((v) => (
            <tr key={v.id}>
              <td className="col-vaga">{v.numeroVaga}</td>
              <td><PlacaVeiculo placa={v.placa} pequena /></td>
              <td>{v.proprietario}</td>
              <td>Ap. {v.apartamento} · Bloco {v.bloco}</td>
              <td>{v.modelo} <span className="suave">({v.cor})</span></td>
              <td>
                <button
                  type="button"
                  className="botao botao-perigo"
                  onClick={() => onRemover(v)}
                  aria-label={`Remover reserva da vaga ${v.numeroVaga}`}
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
