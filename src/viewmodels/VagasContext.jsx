// VIEWMODEL: guarda o estado das vagas e expõe as ações para as telas (View).
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { vagaRepository } from '../services/vagaRepository';
import { TOTAL_VAGAS, criarVaga, validarVaga } from '../models/vaga';

const VagasContext = createContext(null);

export function VagasProvider({ children }) {
  const [vagas, setVagas] = useState(() => vagaRepository.listar());

  // SALVAR: valida, cria e persiste. Retorna { ok, erros } ou { ok, vaga }.
  const salvar = useCallback(
    (dados) => {
      const erros = validarVaga(dados, vagas);
      if (Object.keys(erros).length > 0) return { ok: false, erros };

      const vaga = criarVaga(dados);
      setVagas(vagaRepository.salvar(vaga));
      return { ok: true, vaga };
    },
    [vagas]
  );

  // REMOVER
  const remover = useCallback((id) => {
    setVagas(vagaRepository.remover(id));
  }, []);

  const todasAsVagas = useMemo(() => {
    const porNumero = new Map(vagas.map((v) => [v.numeroVaga, v]));
    return Array.from({ length: TOTAL_VAGAS }, (_, i) => ({
      numero: i + 1,
      reserva: porNumero.get(i + 1) ?? null,
    }));
  }, [vagas]);

  const vagasDisponiveis = useMemo(
    () => todasAsVagas.filter((v) => !v.reserva).map((v) => v.numero),
    [todasAsVagas]
  );

  const valor = { vagas, todasAsVagas, vagasDisponiveis, salvar, remover };

  return <VagasContext.Provider value={valor}>{children}</VagasContext.Provider>;
}

export function useVagas() {
  const contexto = useContext(VagasContext);
  if (!contexto) throw new Error('useVagas deve ser usado dentro de <VagasProvider>.');
  return contexto;
}
