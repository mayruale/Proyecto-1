const { json } = require('express')
const alumnos=require('../recursos/recursos') 

function validarCuotaAlDia(elemento){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("entro en funcion validar cuotas")
            if(!elemento.debeCuota){
                resolve(`el usuario: ${elemento.nombre} puede ingresar al establecimiento!`)
            } else{
                reject(`Error!! ${elemento.nombre} tiene ${elemento.cantidad_cuotas_atrasadas} cuotas pendientes`)
            }
        // Punto 5: la validacion debe responder en 1 segundo (1000 ms).
        }, 1000)
    })
}

//segundo metodo habilitar ingreso
function habilitarIngreso(respuesta){
        setTimeout(()=>{
            console.log(respuesta)
            console.log(`Ingreso habilitado.`)

        }, 6000)
}

//Punto 3. d
/*validarCuotaAlDia(alumnos.lista_alumnos[3])
.then((respuesta)=>{
    habilitarIngreso(respuesta)
})
.catch((error)=>{
    console.log(error)
}) */
function gestionarIngreso(elemento){
return validarCuotaAlDia(elemento) 
.then((respuesta)=>{
    habilitarIngreso(respuesta)
    return respuesta
})
.catch((error)=>{
    throw error
}) 
}
//Para probar gestionaringreso
// gestionarIngreso(alumnos.lista_alumnos[4])

module.exports=gestionarIngreso
