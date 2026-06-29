import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import MachinesPage from './pages/MachinesPage'
import SparesPage from './pages/SparesPage'
import ServicesPage from './pages/ServicesPage'
import SparesServicesPage from './pages/SparesServicesPage'
import ContactPage from './pages/ContactPage'
import { routes } from './data/site'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route path={routes.home} element={<HomePage />} />
          <Route path={routes.about} element={<AboutPage />} />
          <Route path={routes.machines} element={<MachinesPage />} />
          <Route path={routes.spares} element={<SparesPage />} />
          <Route path={routes.services} element={<ServicesPage />} />
          <Route path={routes.sparesServices} element={<SparesServicesPage />} />
          <Route path={routes.contact} element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
