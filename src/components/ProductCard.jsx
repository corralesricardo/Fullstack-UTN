import "./ProductCard.css" //clase 28_51min<
//clase 28, 25min
function ProductCard({image,price,title,description,setCount}){ //clase 29_42min add setCount es una funcion para escribir en el pádre
//function ProductCard({titulo,descripcion,precio}){  ////para manejar variables con los nombres que queramos,recorda cambiar dond ese lo llama.
//use state
//funciones
//useefect
//funcion para detalle
    return(
        //<div>{precio + " ___ " + titulo}</div>
        //<div>{"Precio: $"+price+" ----- "+"Titulo: "+title}</div>
        //<div style={{backgroundColor:"#8dac11ff"}}>
        <div>
            <img src={image} alt={title}/>
            {/* <h1>{title||"Espere_por_default!!"}</h1> */}
            <h1>{title}</h1>
            <p>{description}</p>
            <h2>{"Precio: $"+price}</h2>
            
            {/* precio estilado */}
            <button onClick={() => setCount("Hola")}>Comprar</button>
            
        </div>
    )  
}

export default ProductCard

