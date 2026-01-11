import React from 'react'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Home from './pages/Home'
import NotFound from './pages/Notfound'
import Contact from './pages/Contact'
import Tips from './pages/Tips'
import Tours from './pages/Tours'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path= "/" element={<Home/>} />
        <Route path= "/contact" element={<Contact/>} />
        <Route path= "/tips" element={<Tips/>} />
        <Route path= "/tours" element={<Tours/>} />
        <Route path= "*" element={<NotFound/>} />
      </Routes>
    </Router>
  )
}

export default App