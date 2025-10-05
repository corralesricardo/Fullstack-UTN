//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import Titulo from './components/Titulo';
/////
import { useState,useEffect } from 'react';   //clase28 //userefect 20min
import ProductList from './components/ProductList'; //clasec 28 , 40min
///////////////////////////////////////
//{dentro se ejecuta java script}

//app funcion javascript
function App() {
  

///////
let mensaje= "un mensaje"
///////  useState///////___clase28
//const [variable, funcion] = useState(default)
const [mensaje02, setMensaje] = useState("mensaje por defecto") //hook
const [count, setCount] = useState(0); 
////////////////////useEfect
useEffect(()=>{
console.log("componente montado.") // Se ejecuta 1sola vez(2 veces strict mode).")
},[])
///////
useEffect(()=>{
console.log(count)
},[count])
////////////////////////
  
  ///------------
  //  este es un fragmento.solo react, para no tener un div  dentro de otro div.
  // el fragmento se usa para tirar lso elementos sueltos.
  //<>    </>
  //-----------
  return (
 
  <>
  <Titulo mensaje01={mensaje02}/> {/* mensaje01 tiene que estar en igual en Titulo.jsx */}

  <button onClick={()=> setMensaje("nueva cadena con el cambio de estado")}>  
    cambiar de estado
  </button>

  <button onClick={()=> setCount(count + 1)}>
   contador: {count} 
  </button>

  <br/><br/><br/>

  <Titulo mensaje01={mensaje}/>
 
 <br/><br/><br/>
 
  <ProductList/>

  </>
  )

}

export default App
