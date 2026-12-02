import { useState } from 'react';
import Campo from './Campo';
import PlacaVeiculo from './PlacaVeiculo';
import {
  BLOCOS,
  CORES_SUGERIDAS,
  FORMULARIO_VAZIO,
  normalizarPlaca,
} from '../models/vaga';

export default function VagaForm({ vagasDisponiveis, vagaSugerida, onSalvar }) {
  const [dados, setDados] = useState(() => ({
    ...FORMULARIO_VAZIO,
    numeroVaga: vagasDisponiveis.includes(Number(vagaSugerida)) ? String(vagaSugerida) : '',
  }));
  const [erros, setErros] = useState({});

  function aoAlterar(e) {
    const { name, value } = e.target;
    let novo = value;
    if (name === 'placa') novo = normalizarPlaca(value);
    if (name === 'apartamento') novo = value.replace(/\D/g, '').slice(0, 4);

    setDados((atual) => ({ ...atual, [name]: novo }));
    if (erros[name]) setErros((atual) => ({ ...atual, [name]: undefined }));
  }

  function aoEnviar(e) {
    e.preventDefault();
    const resultado = onSalvar(dados);

    if (!resultado.ok) {
      setErros(resultado.erros);
      const primeiro = Object.keys(resultado.erros)[0];
      document.getElementById(primeiro)?.focus();
      return;
    }
    setErros({});
    setDados(FORMULARIO_VAZIO);
  }

  const atributos = (nome) => ({
    id: nome,
    name: nome,
    value: dados[nome],
    onChange: aoAlterar,
    'aria-invalid': erros[nome] ? 'true' : undefined,
    'aria-describedby': erros[nome] ? `${nome}-erro` : undefined,
  });

  return (
    <form className="formulario" onSubmit={aoEnviar} noValidate>
      <div className="formulario-placa">
        <PlacaVeiculo placa={dados.placa} />
      </div>

      <Campo id="placa" rotulo="Placa do veículo" erro={erros.placa}>
        <input {...atributos('placa')} placeholder="ABC1D23" autoComplete="off" maxLength={7} />
      </Campo>

      <Campo id="proprietario" rotulo="Nome do proprietário" erro={erros.proprietario}>
        <input {...atributos('proprietario')} placeholder="Nome completo" autoComplete="off" />
      </Campo>

      <div className="linha">
        <Campo id="apartamento" rotulo="Número do apartamento" erro={erros.apartamento}>
          <input {...atributos('apartamento')} inputMode="numeric" placeholder="101" />
        </Campo>

        <Campo id="bloco" rotulo="Bloco" erro={erros.bloco}>
          <select {...atributos('bloco')}>
            <option value="">Selecione</option>
            {BLOCOS.map((b) => (
              <option key={b} value={b}>Bloco {b}</option>
            ))}
          </select>
        </Campo>
      </div>

      <div className="linha">
        <Campo id="modelo" rotulo="Modelo do veículo" erro={erros.modelo}>
          <input {...atributos('modelo')} placeholder="Ex.: Honda Civic" autoComplete="off" />
        </Campo>

        <Campo id="cor" rotulo="Cor do veículo" erro={erros.cor}>
          <input {...atributos('cor')} list="cores" placeholder="Ex.: Prata" autoComplete="off" />
          <datalist id="cores">
            {CORES_SUGERIDAS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Campo>
      </div>

      <Campo id="numeroVaga" rotulo="Número da vaga" erro={erros.numeroVaga}>
        <select {...atributos('numeroVaga')} disabled={vagasDisponiveis.length === 0}>
          <option value="">
            {vagasDisponiveis.length === 0 ? 'Nenhuma vaga disponível' : 'Selecione uma vaga livre'}
          </option>
          {vagasDisponiveis.map((n) => (
            <option key={n} value={n}>Vaga {n}</option>
          ))}
        </select>
      </Campo>

      <button type="submit" className="botao botao-primario">
        Salvar reserva
      </button>
    </form>
  );
}
