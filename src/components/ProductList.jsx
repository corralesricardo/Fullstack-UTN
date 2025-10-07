import { useState, useEffect } from 'react'
import ProductCard from './ProductCard';//clase 28,43min

//clase 28, 30min
function ProductList() {
    const [productos, setProductos] = useState([])
    const [loading, setLoading] = useState(true) //clase 28, 1hr-14min rendizado condicional
    const [data, setData] = useState() //clase 29-43min

    async function fetchBack() {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json()
        setProductos(data) //guardar los productos (data) en productos
        setLoading(false) // /rendizado condicional. clase 28-1hs-21m
    }

    useEffect(() => {
        fetchBack()
    }, [])   //[]) se ejecuta al inicio por unica vez

    useEffect(() => {
        console.log("*******----****")
        console.log(productos)
        console.log("*******----****")
    }, [productos])// como muestra en la consola todos los productos por cada actualicion de la variable producto, en este casio solo se actualiza 1 vez.

    /////rendizado condicional
    /*//comentado para version 2.///---------------------------------------------
    if(loading){
            return (<h1 style={{color:"orange"}} >Cargando!!!... Please wait</h1>)
        }
    ///////////////////////////////////
    return(
            <div>
                {
                    loading && <p>Cargando!!!!!!...</p> //rendezizado opcional ver 2, clase 28-1hr_42min
                }
                {        
                //productos.map((producto)=>(<ProductCard key={producto.id} titulo={producto.title} descripcion={producto.description} precio={producto.price}/>)) //para mamejar variables con los nombres que queramos
                !loading && productos.map((producto)=>(<ProductCard key={producto.id} {...producto}/>)) //ejecuta por cada producto
                }
                
            </div>
        )
     
    */
////////////////////////////////---------clase29----------------
    function addCount(nuevoValor) {
        setData((data) => data+" "+nuevoValor);
    }
//------------------------------------------------------------------
    ///rendezicado condicional simplificado:
    /*
    return(
        <div>
            {
               loading ? <p>¡¡Cargando!!...</p> : productos.map((producto)=>(<ProductCard key={producto.id} {...producto} setCount={setCount}/>))
            }
        </div>
    )
    */
///////////////////////////////////////////////////

    return(
        <>
        <div>
            {
              loading ? <p>¡¡Cargando!!...</p> : productos.map((producto)=>(<ProductCard key={producto.id} {...producto} setCount={addCount}/>))
             }
        </div>
        <div>
        {data}
        </div>
        </>
    )

///////////////////////////////////////////////////
/*
    return (
        <div>
            {loading ? (
                <p>¡¡Cargando!!...</p>
             ):(
             <>
             <p>{data}</p>
             <div>
                 <ProductCard setCount={addCount} />
            </div> 
            </>
            )}
        </div>
    )
  */
//////////////////////////////////////////////////////
}

export default ProductList






















/*

2
: 
category
: 
"men's clothing"
producto.description
: 
"great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day."
id
: 
3
image
: 
"https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png"
producto.price
: 
55.99
rating
: 
{rate: 4.7, count: 500}
title
: 
"Mens Cotton Jacket"


*/