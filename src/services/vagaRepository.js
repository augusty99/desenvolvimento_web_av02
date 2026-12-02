// MODEL (acesso a dados): como não há back-end, a "base de dados" é o
// localStorage do navegador. Se um dia houver API, só este arquivo muda.

const CHAVE = 'estacionamento:vagas';

const DADOS_FICTICIOS = [
  { id: 'seed1', placa: 'BRA2E19', proprietario: 'Marina Albuquerque', apartamento: '101', bloco: 'A', modelo: 'Honda Civic', cor: 'Prata', numeroVaga: 1 },
  { id: 'seed2', placa: 'QWE4R56', proprietario: 'Carlos Eduardo Nunes', apartamento: '204', bloco: 'A', modelo: 'Fiat Argo', cor: 'Vermelho', numeroVaga: 2 },
  { id: 'seed3', placa: 'FGH1J23', proprietario: 'Patrícia Lemos', apartamento: '302', bloco: 'B', modelo: 'Volkswagen T-Cross', cor: 'Branco', numeroVaga: 5 },
  { id: 'seed4', placa: 'KLM9N87', proprietario: 'Roberto Siqueira', apartamento: '12', bloco: 'C', modelo: 'Chevrolet Onix', cor: 'Preto', numeroVaga: 8 },
  { id: 'seed5', placa: 'PQR3S45', proprietario: 'Juliana Prado', apartamento: '508', bloco: 'B', modelo: 'Toyota Corolla', cor: 'Cinza', numeroVaga: 11 },
  { id: 'seed6', placa: 'TUV7W89', proprietario: 'Anderson Matos', apartamento: '403', bloco: 'D', modelo: 'Hyundai HB20', cor: 'Azul', numeroVaga: 14 },
].map((v) => ({ ...v, criadoEm: '2026-01-01T12:00:00.000Z' }));

function gravar(vagas) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(vagas));
  } catch {
    // armazenamento indisponível: a aplicação continua em memória
  }
  return vagas;
}

export const vagaRepository = {
  // LISTAR
  listar() {
    try {
      const bruto = localStorage.getItem(CHAVE);
      if (bruto === null) return gravar(DADOS_FICTICIOS);
      return JSON.parse(bruto);
    } catch {
      return DADOS_FICTICIOS;
    }
  },

  // SALVAR (devolve a lista atualizada)
  salvar(vaga) {
    return gravar([...this.listar(), vaga]);
  },

  // REMOVER (devolve a lista atualizada)
  remover(id) {
    return gravar(this.listar().filter((v) => v.id !== id));
  },
};
