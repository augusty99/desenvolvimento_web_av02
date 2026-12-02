// MODEL: regras de negócio e formato dos dados de uma reserva de vaga.

export const TOTAL_VAGAS = 20;
export const BLOCOS = ['A', 'B', 'C', 'D'];
export const CORES_SUGERIDAS = [
  'Branco', 'Preto', 'Prata', 'Cinza', 'Vermelho', 'Azul', 'Verde', 'Amarelo',
];

export const FORMULARIO_VAZIO = {
  placa: '',
  proprietario: '',
  apartamento: '',
  bloco: '',
  modelo: '',
  cor: '',
  numeroVaga: '',
};

// Aceita placa antiga (ABC1234) e Mercosul (ABC1D23).
const REGEX_PLACA = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;

export function normalizarPlaca(valor) {
  return String(valor).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7);
}

export function formatarPlaca(placa) {
  return placa.length > 3 ? `${placa.slice(0, 3)}-${placa.slice(3)}` : placa;
}

export function criarVaga(dados) {
  return {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    placa: normalizarPlaca(dados.placa),
    proprietario: dados.proprietario.trim(),
    apartamento: dados.apartamento.trim(),
    bloco: dados.bloco,
    modelo: dados.modelo.trim(),
    cor: dados.cor.trim(),
    numeroVaga: Number(dados.numeroVaga),
    criadoEm: new Date().toISOString(),
  };
}

// Retorna um objeto { campo: 'mensagem' }. Vazio = formulário válido.
export function validarVaga(dados, vagasExistentes = []) {
  const erros = {};
  const placa = normalizarPlaca(dados.placa);
  const numeroVaga = Number(dados.numeroVaga);

  if (!placa) {
    erros.placa = 'Informe a placa do veículo.';
  } else if (!REGEX_PLACA.test(placa)) {
    erros.placa = 'Placa inválida. Use o formato ABC1234 ou ABC1D23.';
  } else if (vagasExistentes.some((v) => v.placa === placa)) {
    erros.placa = 'Já existe uma reserva para esta placa.';
  }

  if (dados.proprietario.trim().length < 3) {
    erros.proprietario = 'Informe o nome do proprietário (mínimo 3 letras).';
  }

  if (!/^\d{1,4}$/.test(dados.apartamento.trim())) {
    erros.apartamento = 'Informe o número do apartamento (somente números).';
  }

  if (!BLOCOS.includes(dados.bloco)) {
    erros.bloco = 'Selecione o bloco.';
  }

  if (!dados.modelo.trim()) {
    erros.modelo = 'Informe o modelo do veículo.';
  }

  if (!dados.cor.trim()) {
    erros.cor = 'Informe a cor do veículo.';
  }

  if (!dados.numeroVaga) {
    erros.numeroVaga = 'Selecione a vaga.';
  } else if (numeroVaga < 1 || numeroVaga > TOTAL_VAGAS) {
    erros.numeroVaga = `A vaga deve estar entre 1 e ${TOTAL_VAGAS}.`;
  } else if (vagasExistentes.some((v) => v.numeroVaga === numeroVaga)) {
    erros.numeroVaga = 'Esta vaga já está ocupada.';
  }

  return erros;
}
