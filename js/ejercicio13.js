function validacion(){
    let edad_verificar = parseInt(document.getElementById("edad").value)
    let mensaje;

    if(edad_verificar <0){
         mensaje= "Ingresa una edad mayor a 0.";
    
    }else{
        if(edad_verificar<18){
            mensaje = "No puedes votar."
        } else{
            mensaje = "Puedes votar"
        }
    }

    document.getElementById("respuesta").value = mensaje;
}