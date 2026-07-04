let estudiantes = [];

function addStudent(){
    let nombre = document.getElementById("name").value
    let calificacion = parseFloat(document.getElementById("calificacion").value)

    if (nombre === "" || calificacion === "") {
        alert("Complete todos los campos.");
        return;
    }

    if (isNaN(calificacion) || calificacion < 0 || calificacion > 100) {
        alert("Ingrese una calificación valida (0-100).");
        return;
    }

    let estudiante = {
    name : nombre,
    calf : calificacion
    };

    estudiantes.push(estudiante);
    
    console.log("Estudiante agregado:", estudiante);
    console.log(estudiante.name);
    console.log(estudiante.calf);

    document.getElementById("name").value = ""
    document.getElementById("calificacion").value = ""
}


function calStudent(){
    if (estudiantes.length === 0) {
        alert("No hay estudiantes registrados para calcular.");
        return;
    }

    estudiantes.forEach(estudiante => {
    console.log(estudiante.nombre);
    });

    let promedio = estudiantes.reduce((total, estudiante) => total + estudiante.calf, 0) / estudiantes.length;
    
    let estudianteMayor = estudiantes[0];
    let estudianteMenor = estudiantes[0];

    estudiantes.forEach(estudiante => {
        if (estudiante.calf > estudianteMayor.calf) 
            estudianteMayor = estudiante; 
        
        if (estudiante.calf < estudianteMenor.calf) 
            estudianteMenor = estudiante; 
    
        });
    document.getElementById("prom").value = promedio.toFixed(2);
    document.getElementById("mayor").value = estudianteMayor.name;
    document.getElementById("menor").value = estudianteMenor.name;
}
