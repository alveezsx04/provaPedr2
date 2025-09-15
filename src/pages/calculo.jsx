import { useState } from "react";
import '../../styles/estilos.scss';

function Mult() {
  const [n1, setN1] = useState(0);
  const [n2, setN2] = useState(0);
  const [resultado, setResultado] = useState(0);

  function multiplicar() {
    setResultado(Number(n1) * Number(n2)); 
  }

  return (
    <div className="calculo">
      <h2>Multiplicação de dois números</h2>
      <input type="number" value={n1} onChange={(e) => setN1(e.target.value)} />
      <input type="number" value={n2} onChange={(e) => setN2(e.target.value)} />
      <button onClick={multiplicar}>Multiplicar</button>
      <p>Resultado: {resultado}</p>
    </div>
  );
}

export default Mult;