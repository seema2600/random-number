import { useState } from "react";

function Counter() {

  var [number, setNumber] = useState(0);

  function generateRandom() {
    const randomNum = Math.floor(Math.random() * 100); // 0 to 99
    setNumber(randomNum);
  }

  return (
    <div>
      <h1>{number}</h1>
      <button onClick={generateRandom}>Generate Random</button>
    </div>
  );
}

export default Counter;
