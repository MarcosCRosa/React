import { useState } from "react";

function Contador() {
  const [valor, setValor] = useState<number>(0);
  
  function handleClick() {
    setValor(valor + 1);
  }
  return (
    <div>
      <h2>Contador</h2>
      <h3>Valor:{valor}</h3>
      <button onClick={handleClick}>Incrementar</button>
    </div>
  )
}

export default Contador;