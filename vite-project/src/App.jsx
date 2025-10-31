import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Service from './Service'
import { Route,Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Event from './Event'
import Bg from './Bg'
import Psw from './Psw'
import Api from './Api'


function App() {

  return (
    <>
<Navbar/>
    
<Routes>
<Route path='' element={<Home/>}/>
<Route path='about' element={<About/>}/>
<Route path='contact' element={<Contact/>}/>
<Route path='service' element={<Service/>}/>
<Route path='event' element={<Event/>}/>
<Route path='bg' element={<Bg/>} />
<Route path='psw' element={<Psw/>}/>
<Route path='Api' element={<Api/>} />

</Routes>

     
    </>
  )
}

export default App
