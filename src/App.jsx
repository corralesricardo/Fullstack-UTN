//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import Titulo from './components/Titulo';
/////
import { useState,useEffect } from 'react';   //clase28 //userefect 20min
import ProductList from './components/ProductList'; //clasec 28 , 40min
////clase 29 child 1h 12min
import Card from './components/Card';
////Manejo de eventos____clase 29 1hr 32min
import Form from './components/Form';
///////////////////////////////////////
//{dentro se ejecuta java script}
//app funcion javascript
function App() {
  

///////
let mensaje= "un mensaje"
///////  useState///////___clase28  ///El hook useState es el que nos permite agregarle un estado local a un componente funcional y cambiar
//hook para comunicart lo que esta arriba/fuera de return.
//const [variable, funcion] = useState(default)
const [mensaje02, setMensaje] = useState("mensaje por defecto") //hook,son funciones que permiten enganchar nuestros componentes funcionales a características propias de un componente de clase. Es decir, proporcionan un estado y un ciclo de vida a estos componentes evitándonos a los desarrolladores el uso de las clases.
const [count, setCount] = useState(0); 
////////////////////useEfect ----------------------
useEffect(()=>{
console.log("componente montado.") // Se ejecuta 1sola vez(2 veces strict mode).")
},[])
/////////
useEffect(()=>{
console.log(count)
},[count])
////////////////////////--------------------------
  
  ///------------
  //  este es un fragmento.solo react, para no tener un div  dentro de otro div.
  // el fragmento se usa para tirar lso elementos sueltos.
  //<>    </>
  //-----------
  return (
 
  <>
  <Form/>
  
  <br/><br/><br/>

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

    <Card>
        <h1>card 1_h1</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
    </Card>

    {/*  */}
    <ProductList/>

    <Card>
    <h3>card 2_h3</h3>
    <a href='https://www.google.com'>ir al Link</a>
    <br/>
    </Card>

  </>
  )

}

export default App


//clase 28, 1hr-14min rendizado condicional
//childreen clase 29 1hr:8m
//Manejo de eventos onClick,move mouse,formularios.. etc   clase 29-1hr_24min