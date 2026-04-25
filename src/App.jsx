import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Tendencias from './pages/Tendencias'
import Categorias from './pages/Categorias'
import Detalle from './pages/Detalle'

const App = () => {
  return (
    <BrowserRouter>
    <div className='App'>
      <Header/>
        <Routes>
          <Route path='/' element={<Inicio/>}/>
          <Route path='/inicio' element={<Inicio/>}/>
          <Route path='/tendencias/:id' element={<Tendencias/>}/>
          <Route path='/categorias/:tipo/:id' element={<Categorias/>}/>
          <Route path='/detalle/:tipo/:id' element={<Detalle/>}/>
        </Routes>
      <Footer/>
    </div>
    </BrowserRouter>
  )
}

export default App