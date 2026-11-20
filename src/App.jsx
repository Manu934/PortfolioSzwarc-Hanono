import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Quote from './components/Quote.jsx'
import Game from './components/Game.jsx'
import Path from './components/Path.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './useReveal.js'

export default function App() {
  useReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Quote />
        <Game />
        <Path />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
