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
        }, 8000)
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
    console.log(error)
}) 
}
gestionarIngreso(alumnos.lista_alumnos[4])
