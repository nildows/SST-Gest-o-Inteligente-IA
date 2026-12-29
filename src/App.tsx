import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Empresas from './pages/Empresas'
import Unidades from './pages/Unidades'
import Setores from './pages/Setores'
import Trabalhadores from './pages/Trabalhadores'
import Usuarios from './pages/Usuarios'
import Inspecoes from './pages/Inspecoes'
import Checklist from './pages/Checklist'
import Riscos from './pages/Riscos'
import NaoConformidades from './pages/NaoConformidades'
import PlanosAcao from './pages/PlanosAcao'
import Acidentes from './pages/Acidentes'
import Epi from './pages/Epi'
import Treinamentos from './pages/Treinamentos'
import Documentos from './pages/Documentos'
import Nr from './pages/Nr'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
      <Route path="/empresas" element={<Layout><Empresas /></Layout>} />
      <Route path="/unidades" element={<Layout><Unidades /></Layout>} />
      <Route path="/setores" element={<Layout><Setores /></Layout>} />
      <Route path="/trabalhadores" element={<Layout><Trabalhadores /></Layout>} />
      <Route path="/usuarios" element={<Layout><Usuarios /></Layout>} />
      <Route path="/inspecoes" element={<Layout><Inspecoes /></Layout>} />
      <Route path="/checklist" element={<Layout><Checklist /></Layout>} />
      <Route path="/riscos" element={<Layout><Riscos /></Layout>} />
      <Route path="/nao-conformidades" element={<Layout><NaoConformidades /></Layout>} />
      <Route path="/planos-acao" element={<Layout><PlanosAcao /></Layout>} />
      <Route path="/acidentes" element={<Layout><Acidentes /></Layout>} />
      <Route path="/epi" element={<Layout><Epi /></Layout>} />
      <Route path="/treinamentos" element={<Layout><Treinamentos /></Layout>} />
      <Route path="/documentos" element={<Layout><Documentos /></Layout>} />
      <Route path="/nr" element={<Layout><Nr /></Layout>} />
    </Routes>
  )
}

export default App
