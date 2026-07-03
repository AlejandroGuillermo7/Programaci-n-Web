function conversion (){
    let celsius = parseFloat(document.getElementById("numero").value)

    if (isNaN(celsius)) {
        alert("Por favor, ingresa un número válido.");
        return;
    }

    let fahrenheit = (celsius * (9/5)) + 32;

    document.getElementById("resultado").value = fahrenheit;
}