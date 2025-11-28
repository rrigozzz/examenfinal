function calcular() {
    let tempC = parseFloat(document.getElementById("tempC").value);

    if (isNaN(tempC)) {
        document.getElementById("resultado").textContent = "Por favor ingresa un número.";
        return;
    }
    
    let tempF = (tempC * 9/5) + 32;

    let estado = "";

    if (tempC > 100) {
        estado = "GAS";
    }  else if (tempC === 100){
        estado = "CONDENSACION";    
    }  else if (tempC < 100 && tempC > 0) {
        estado = "LÍQUIDO";
    } else if (tempC === 0) {
        estado = "SOLIDIFICACIÓN";
    } else if (tempC < 0) {
        estado = "SÓLIDO";
    }

     document.getElementById("resultado").textContent =
        `Temperatura: ${tempC.toFixed(2)} °C = ${tempF.toFixed(2)} °F. Estado del agua: ${estado}.`;
}
