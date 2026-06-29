import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ClientLogoCarousel from '../components/ClientLogoCarousel'
import { useLocalizedContent } from '../hooks/useLocalizedContent'
import { clientsSection } from '../data/site'

export default function Layout() {
  const clients = useLocalizedContent(clientsSection)

  return (
    <>
      <Header />
      <Outlet />
      <ClientLogoCarousel title={clients.title} />
      <Footer />
    </>
  )
}
