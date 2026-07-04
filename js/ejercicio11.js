function conversion_millas(){

    let valor_k = parseFloat(document.getElementById("kilometros").value)

    if (isNaN(valor_k)) {
        alert("Por favor, ingresa un número válido.");
        return;
    }
    const multiplicando = 0.621371

    let millas = valor_k * multiplicando

    document.getElementById("resultado").value = millas

}