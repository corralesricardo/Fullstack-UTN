import ProductList from './ProductList';//clase 29 , 1:38min

function Card({children}){
    function aviso(){
        //alert("click a card generica")
        console.log("click a card generica!!")
    }

    function boton(evento){
        evento.stopPropagation() //clase29-1hr-36min, evitar propagacion de mensajes pór varios onclick superpuestos
        console.log("click al boton!!")
    }

    return <div onClick={aviso} style={{backgroundColor:"#e14949ff"}}>
        <ProductList/>

        {children}

        <button onClick={boton}>boton</button>
        
        </div>
    
}

export default Card