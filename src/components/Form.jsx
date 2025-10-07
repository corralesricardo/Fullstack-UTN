import { useState, useEffect } from 'react'
//clase 29_1hr_31min
function Form(){
    const [nombre,setNombre] = useState("")

    useEffect(()=>{
        console.log(nombre)
    }),[nombre]

    function enviar(evento){
        evento.preventDeFault() //con esto no deberia realizar un refresh la pagina luego de enviar
        console.log("enviado!!")
    }

    return <form onSubmit={enviar}>
        <label>Nombre</label>
        <input type="text" style={{color:"red"}} onChange={(e)=>setNombre(e.target.value)}/> {/* e. clase29-1hr_38min eventos */}
        <button type="submit" style={{color:"green"}}>Enviar</button>
    </form>
}

export default Form