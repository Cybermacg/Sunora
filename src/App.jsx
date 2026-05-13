import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import MiddleBelt from './components/MiddleBelt'
import Advantages from './components/Advantages'
import WhoWeAre from './components/WhoWeAre'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)


  return(
    <div>
      <Header/>
      <HeroSection/>
      <MiddleBelt/>
      <Advantages/>
      <WhoWeAre/>
      <Projects/>
      <Testimonials/>
      <Footer/>
    </div>
  )

}
export default App
