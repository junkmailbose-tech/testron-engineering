import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import StickyContactForm from '../components/StickyContactForm'
import { routes } from '../data/site'

export default function Layout() {
  const { pathname } = useLocation()
  const showStickyContact = pathname !== routes.contact

  return (
    <>
      <Header />
      <Outlet />
      {showStickyContact && <StickyContactForm />}
      <Footer />
    </>
  )
}
