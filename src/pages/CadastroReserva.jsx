import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Modal from '../components/Modal';
import VagaForm from '../components/VagaForm';
import { useVagas } from '../viewmodels/VagasContext';

export default function CadastroReserva() {
  const { vagasDisponiveis, salvar } = useVagas();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [salva, setSalva] = useState(null);

  function aoSalvar(dados) {
    const resultado = salvar(dados);
    if (resultado.ok) {
      // Requisito do desafio: mostrar os dados do formulário no console.
      console.log('Reserva cadastrada:', {
        placa: resultado.vaga.placa,
        proprietario: resultado.vaga.proprietario,
        apartamento: resultado.vaga.apartamento,
        bloco: resultado.vaga.bloco,
        modelo: resultado.vaga.modelo,
        cor: resultado.vaga.cor,
        numeroVaga: resultado.vaga.numeroVaga,
      });
      setSalva(resultado.vaga); // abre o pop-up de sucesso
    }
    return resultado;
  }

  return (
    <section className="secao-estreita">
      <h1>Nova reserva de vaga</h1>
      <p className="resumo">Preencha os dados do veículo e do morador.</p>

      <VagaForm
        vagasDisponiveis={vagasDisponiveis}
        vagaSugerida={params.get('vaga')}
        onSalvar={aoSalvar}
      />

      {salva && (
        <Modal
          titulo="Cadastro realizado com sucesso!"
          onClose={() => setSalva(null)}
          acoes={
            <>
              <button type="button" className="botao" onClick={() => setSalva(null)}>
                Nova reserva
              </button>
              <button
                type="button"
                className="botao botao-primario"
                onClick={() => navigate('/vagas')}
              >
                Ver vagas cadastradas
              </button>
            </>
          }
        >
          <p>
            A vaga {salva.numeroVaga} foi reservada para {salva.proprietario} (ap.{' '}
            {salva.apartamento}, bloco {salva.bloco}).
          </p>
        </Modal>
      )}
    </section>
  );
}
