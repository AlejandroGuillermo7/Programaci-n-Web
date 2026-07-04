function conversionMD(){
    let  p_mexicanos = parseFloat(document.getElementById("p_mexicanos").value)

    const tasa_cambio = 0.055
    let resultado = p_mexicanos * tasa_cambio;

    document.getElementById("dolares").value = resultado;
}