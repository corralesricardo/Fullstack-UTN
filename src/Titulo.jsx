import "./Titulo.css"

const stilos = {
    titulo: {
    color:"yellow",
    backgroundColor:"black",
    },
    subtitulo: {
    color:"blue",
    backgroundColor:"yellow",
    },
    parrafo: {
    color:"yellow",
    backgroundColor:"orange",
    bordercolor: "#09060bff"
    }
};

function Titulo({mensaje01}) {
   return(
    <> {/*//solo puede retornan uno solo, para mas se utiliza el <> */}
    <h1>Titulo Personalizado. {mensaje01}</h1> {/*//stylo  lo saca de titulo.css */}
    <br/>
    <h2 style={{color:"green",backgroundColor:"cyan"}}>Subtitulo Personalizado.</h2>
    <p style={stilos.parrafo}>texto....</p>
    <h2 style={stilos.subtitulo}>Otro Subtitulo Personalizado.</h2>
    </>
    );
}
 
export default Titulo

//.jsx es un javascript que luego la parte html se va traducir a html.
//las etiquetas de html como class pasan a ser className, estos cambios
//facilitan la traduccion.
//este es un componente de react,este retorna un h1... 

//clase 27, 54 mmin