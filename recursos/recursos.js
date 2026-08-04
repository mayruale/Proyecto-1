//2_ crear un objeto: dentro del objeto un array de 5 elementos
/*El objeto debe contener un array con cinco elementos. 
Se debe asignar un nombre al objeto. 
Se debe asignar un nombre al array. 
Cada elemento del array debe ser un objeto. 
Cada objeto debe tener seis propiedades en total.*/
const alumnos={

    lista_alumnos: [
        {
            id: 1,
            nombre: "Fati",
            debeCuota: true,
            cantidad_cuotas_atrasadas: 2,
            deporte: "natacion",
            fecha_inicio: "01/04"
        },
        {
            id: 2,
            nombre: "Fabri",
            debeCuota: false,
            cantidad_cuotas_atrasadas: 0,
            deporte: "patin en linea",
            fecha_inicio: "01/07"
        },
        {
            id: 3,
            nombre: "Florencia",
            debeCuota: true,
            cantidad_cuotas_atrasadas: 1,
            deporte: "natacion",
            fecha_inicio: "01/06"
        },
        {
            id: 4,
            nombre: "Kiko",
            debeCuota: false,
            cantidad_cuotas_atrasadas: 0,
            deporte: "futbol",
            fecha_inicio: "01/04"
        },
        {
            id: 5,
            nombre: "Paty",
            debeCuota: false,
            cantidad_cuotas_atrasadas: 0,
            deporte: "yoga",
            fecha_inicio: "12/05"
        }
    ]
};

module.exports = alumnos;