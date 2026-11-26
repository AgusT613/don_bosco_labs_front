import React from 'react'
import { About } from './components/Home/About'
import { Booking } from './components/Home/Booking'
import { Footer } from './components/Footer'
import { Galery } from './components/Home/Galery'
import { Hero } from './components/Home/Hero'
import { NavBar } from './components/Home/NavBar'
import { TimeLine } from './components/Home/TimeLine'

function App () {
  return (
    <div id='home' className='min-h-screen bg-slate-50 flex flex-col justify-between overflow-x-hidden'>
      <NavBar />
      <main className='max-w-7xl mx-auto w-full px-3 sm:px-6 pt-20 sm:pt-24 space-y-12 sm:space-y-16'>
        <Hero />
        <About />
        <Galery />
        <TimeLine />
        <Booking />
      </main>
      <Footer />
    </div>
  )
}

export default App
