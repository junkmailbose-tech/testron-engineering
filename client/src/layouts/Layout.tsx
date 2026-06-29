import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ClientLogoCarousel from '../components/ClientLogoCarousel'
import { pickLocalized } from '../data/localize'
import { clientsSection } from '../data/site'

export default function Layout() {
  const { i18n } = useTranslation()
  const clients = pickLocalized(clientsSection, i18n.language)

  return (
    <>
      <Header />
      <Outlet />
      <ClientLogoCarousel title={clients.title} />
      <Footer />
    </>
  )
}
