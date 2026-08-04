const express= require(`express`)
const alumnos = require("./recursos/recursos")
const gestioIngreso=require("./controller/controller")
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

app.get(`/alumnos/deudores/:debeCuota`, (req,res)=>{
    
    const esDeudor=req.params.debeCuota

    //Control por si el parametro debeCuota no sea "true" o "false"
    if(esDeudor!="true" && esDeudor!="false"){
        return res.status(400).json("El valor del parametro no es true ni false")
    }

    //se crea una variable para guardar la comparacion de esDeudor (guarda "true" o "false")
    let debeCuota = false
    if(esDeudor==="true"){
        debeCuota = true
    }    
    //crea una variable para guardar el resultado del filtro de alumnos
    const alumnosFiltrados=alumnos.lista_alumnos.filter((alumnos)=>{
        return alumnos.debeCuota===debeCuota

    })

    if(alumnosFiltrados.length===0){
        return res.status(404).json("No se encontraron alumnos que coincidan con el valor recibido")
    }

    return res.status(200).json(alumnosFiltrados)

})
    /*C) Un GET para la URL PARAM, un id del usuario. 
     Este GET debe ejecutar el metodo realizado en el punto 3 e.*/

app.get(`/alumnos/:id`, (req,res)=>{
    const idAlumno=parseInt(req.params.id)

    const alumnoEncontrado=alumnos.lista_alumnos.find((alumno)=>{
        return alumno.id===idAlumno
    })

    if(alumnoEncontrado === undefined){
        return res.status(404).json("No se encontraron alumnos que coincidan con el id recibido")
    }
    gestioIngreso(alumnoEncontrado)
    .then((respuesta)=>{
        return res.status(200).json(respuesta)
    })
    .catch((error)=>{
        return res.status(403).json(error)
    })
})

app.listen(RECUPERATORIO_PUERTO, RECUPERATORIO_HOST, ()=>{
    console.log(`servidor corriendo en http://${RECUPERATORIO_HOST}:${RECUPERATORIO_PUERTO}`)  
})
