# Controle de Estacionamento — React

Front-end de controle de estacionamento de condomínio, desenvolvido com **ReactJS** (Vite) para o desafio *Desenvolvimento com React* (SENAI).

## Telas e rotas

| Rota           | Tela              | O que faz                                                                 |
| -------------- | ----------------- | ------------------------------------------------------------------------- |
| `/vagas`       | Vagas cadastradas | Lista as reservas, com busca e botão **Remover** (com confirmação).       |
| `/disponiveis` | Vagas disponíveis | Mostra as vagas livres; clicar em uma leva ao cadastro com a vaga marcada. |
| `/cadastro`    | Nova reserva      | Formulário completo; ao salvar, `console.log` dos dados + pop-up de sucesso. |

Campos do cadastro: placa, nome do proprietário, número e bloco do apartamento, modelo, cor e número da vaga.

## Como executar

```bash
npm install
npm run dev      # desenvolvimento (http://localhost:5173)
npm run build    # gera a pasta dist
```

## Arquitetura (MVVM)

```
src/
├── models/          # MODEL: regras e validações (vaga.js)
├── services/        # MODEL: acesso aos dados (vagaRepository.js → listar, salvar, remover)
├── viewmodels/      # VIEWMODEL: estado e ações (VagasContext.jsx)
├── components/      # VIEW: componentes reutilizáveis (Layout, Modal, VagaForm, VagaTabela...)
├── pages/           # VIEW: telas ligadas às rotas
└── styles/          # CSS global
```

- **Componentização:** Layout, Campo, PlacaVeiculo, VagaForm, VagaTabela, VagaBox e Modal.
- **Gerenciamento de estado:** `useState` + Context API (`VagasProvider` / `useVagas`).
- **Rotas:** `react-router-dom` (`Routes`, `NavLink`, `useSearchParams`, `useNavigate`).
- **Listar / salvar / remover:** implementados em `vagaRepository` e expostos pelo ViewModel.
- **Persistência:** sem back-end, os dados ficam no `localStorage`, iniciando com dados fictícios.
