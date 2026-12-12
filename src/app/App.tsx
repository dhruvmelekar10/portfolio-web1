import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { Home } from './pages/Home'

export function App() {
  return (
    <>
      <Preloader />
      <Nav />
      <main id="top">
        <Home />
      </main>
      <Footer />
    </>
  )
}
