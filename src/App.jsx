import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Titulo from './titulo'


//import { useState } from 'react'
//{dentro se ejecuta java script}

function App() {
  const [count, setCount] = useState(0)


  //  este es un fragmento.solo react, para no tener un div  dentro de otro div.
  // el fragmento se usa para tirar lso elementos sueltos.
  
  //<>    </>
  return (
    <>
      <div>
        <Titulo>lalala</Titulo>
        <Titulo/>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more.
        <br/>
        realiza un click en los logos,para mas informacion!!        
      </p>
    </>
  )
}

export default App
