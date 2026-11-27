import './manu.css'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Profile from './components/Profile.jsx'
import Path from './components/Path.jsx'
import Subjects from './components/Subjects.jsx'
import Contact from './components/Contact.jsx'
import useReveal from '../../useReveal.js'

export default function ManuApp() {
  useReveal()

  return (
    <div className="manu">
      <Header />
      <main>
        <Hero />
        <Profile />
        <Path />
        <Subjects />
        <Contact />
      </main>
    </div>
  )
}
