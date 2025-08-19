import {} from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import { Header } from './Components/Header'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<p>hola ruta 1</p>} />
        </Routes>
      </main>
    </>
  )
}

export default App
