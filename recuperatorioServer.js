const express= require(`express`)
const alumnos = require("./recursos/recursos")
const app= express()

const RECUPERATORIO_PUERTO=3008
const RECUPERATORIO_HOST=`127.0.0.1`

app.get(`/`,(req,res)=>{
//imporante! no olvidar req,res
    res.send("Bienvenidos al servidor Maychu")
})

//A) un GET que traiga todos los objetos del array

app.get(`/lista_alumnos`,(req,res)=>{
    res.status(200).json(alumnos.lista_alumnos)
})
    /*res.status(200)
    res.setHeader('Content-Type', 'application/json')
    res.send(JSON.stringify(alumnos.lista_alumnos))
})*/

/*B) Un GET que reciba "debeCuota" por URL PARAM (utiliza filter)
    y te traiga lo elementos coincidan con el valor pasado,
    true o false, para traer todos los ususarios que tienen la cuota al dia o 
    todos los usuarios que deben cuotas. 
    En caso de que no coincida ninguno, debe informar error y el codigo de error http correspondiente.*/

app.get(`/lista_alumnos/:debeCuota`, (req,res)=>{

})
    /*C) Un GET para la URL PARAM, un id del usuario. 
     Este GET debe ejecutar el metodo realizado en el punto 3 e.*/

app.listen(RECUPERATORIO_PUERTO, RECUPERATORIO_HOST, ()=>{
    console.log(`servidor corriendo en http:// ${RECUPERATORIO_HOST}:${RECUPERATORIO_PUERTO}`)  
})