import { React } from 'react'

// import { gsap } from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/Header'
import Home from './pages/homepage/Home'


export default function App() {
  return (
    <div className="mini-h-screen ">
      <Header />
      <Home />
    </div>
  )
}