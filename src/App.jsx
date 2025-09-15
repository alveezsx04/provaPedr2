import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Nome from './pages/inicio.jsx'
import Mult from './pages/calculo.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path= "/" element={ <Nome/>} />
        <Route path= "/multiplicacao" element={ <Mult/>} />

      </Routes>
    </BrowserRouter>
  )
}
export default App;