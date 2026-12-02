import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ListarVagas from './pages/ListarVagas';
import VagasDisponiveis from './pages/VagasDisponiveis';
import CadastroReserva from './pages/CadastroReserva';
import NaoEncontrada from './pages/NaoEncontrada';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/vagas" replace />} />
        <Route path="/vagas" element={<ListarVagas />} />
        <Route path="/disponiveis" element={<VagasDisponiveis />} />
        <Route path="/cadastro" element={<CadastroReserva />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  );
}
