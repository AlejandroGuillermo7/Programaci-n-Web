function calcular(){

    let cadena_n = document.getElementById("cadena").value
    
    let arreglo = cadena_n.split(",");

    let numeros = arreglo.map(Number);

    if (numeros.some(isNaN) || cadena_n.trim() === "") {
        alert("Por favor, ingresa una lista válida de números separados por comas.");
        return;
    }

    let n_mayor = Math.max(...numeros)
    let n_menor = Math.min(...numeros)

    let suma = numeros.reduce((acc, valor) => acc + valor, 0);
    let prom = suma / numeros.length;


    document.getElementById("mayor").value = n_mayor;
    document.getElementById("menor").value = n_menor;
    document.getElementById("promedio").value = prom;
}