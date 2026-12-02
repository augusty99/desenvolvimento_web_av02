import { NavLink, Outlet } from 'react-router-dom';

const LINKS = [
  { to: '/vagas', rotulo: 'Vagas cadastradas' },
  { to: '/disponiveis', rotulo: 'Vagas disponíveis' },
  { to: '/cadastro', rotulo: 'Nova reserva' },
];

export default function Layout() {
  return (
    <>
      <header className="topo">
        <div className="topo-conteudo">
          <p className="marca">Estacionamento do condomínio</p>
          <nav aria-label="Principal">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => (isActive ? 'nav-link ativo' : 'nav-link')}
              >
                {l.rotulo}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="conteudo">
        <Outlet />
      </main>
    </>
  );
}
