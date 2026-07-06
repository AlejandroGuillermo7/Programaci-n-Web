const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => {
    if(b !== 0){
        a/b
    }else{
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "No es posibles la Division por cero",
                footer: "Revisa el segundo campo"
            });
    }}

function calcularOperacion(operacion) {
    const numero1 = document.getElementById('numero1').value;
    const numero2 = document.getElementById('numero2').value;
    const resultadoInput = document.getElementById('resultado');

   
    if (numero1.trim() === '' || numero2.trim() === '' || isNaN(numero1) || isNaN(numero2)) {
        resultadoInput.value = 'Error: ingresa numeros validos';
        Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Ingresa números válidos en ambos campos",
                footer: "Revisa que no haya letras ni campos vacíos"
            });
        return;
    }

    const a = parseFloat(numero1);
    const b = parseFloat(numero2);
    let resultado;

    switch (operacion) {
        case 'suma':
            resultado = sumar(a, b);
            break;
        case 'resta':
            resultado = restar(a, b);
            break;
        case 'multiplicacion':
            resultado = multiplicar(a, b);
            break;
        case 'division':
            resultado = dividir(a, b);
            break;
        default:
            resultado = 'Operación no reconocida';
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Operación no reconocida",
                footer: "Revisa los campos"
            });
    }

    resultadoInput.value = resultado;
}