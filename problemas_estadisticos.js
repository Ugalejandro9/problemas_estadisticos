// ------------------------------------------
// 1. Calcular el promedio de calificaciones 
function calcularPromedio(calificaciones) {
    let suma = 0;
    for (let i = 0; i < calificaciones.length; i++) {
        suma += calificaciones[i];
    }
    const promedio = suma / calificaciones.length;
    console.log(`1. Promedio de calificaciones: ${promedio.toFixed(2)}`);
}
calcularPromedio([85, 90, 78, 92, 88, 76, 95, 89, 84, 91]);


// ------------------------------------------
// 2. Encontrar temperatura máxima y mínima
function encontrarMaxMin(temperaturas) {
    let max = temperaturas[0];
    let min = temperaturas[0];
    for (let i = 1; i < temperaturas.length; i++) {
        if (temperaturas[i] > max) max = temperaturas[i];
        if (temperaturas[i] < min) min = temperaturas[i];
    }
    console.log(`2. Temperatura máxima: ${max}°C, mínima: ${min}°C`);
}
encontrarMaxMin([22, 25, 19, 30, 28, 21, 26]);


// ------------------------------------------
// 3. Contar frecuencia de colores
function contarFrecuenciaColores(colores) {
    const frecuencia = {};
    for (let i = 0; i < colores.length; i++) {
        const color = colores[i];
        if (frecuencia[color]) {
            frecuencia[color]++;
        } else {
            frecuencia[color] = 1;
        }
    }

    console.log(`3. Frecuencia de colores:`);
    for (let color in frecuencia) {
        console.log(`   - ${color}: ${frecuencia[color]} veces`);
    }
}
contarFrecuenciaColores(['rojo', 'azul', 'verde', 'rojo', 'azul', 'rojo', 'amarillo', 'verde', 'azul']);
z

// 4. Contar cuántas ventas están por encima del promedio 
function contarVentasSobrePromedio(ventas) {
    let suma = 0;
    for (let i = 0; i < ventas.length; i++) {
        suma += ventas[i];
    }
    const promedio = suma / ventas.length;

    let contador = 0;
    for (let i = 0; i < ventas.length; i++) {
        if (ventas[i] > promedio) {
            contador++;
        }
    }

    console.log(`4. Promedio de ventas: ${promedio.toFixed(2)}. Ventas sobre el promedio: ${contador}`);
}
contarVentasSobrePromedio([1000, 1200, 900, 1500, 1100, 1300, 800, 1250]);


// ------------------------------------------
// 5. Calcular la mediana de edades
function calcularMediana(edades) {
    const copia = [];
    for (let i = 0; i < edades.length; i++) {
        copia.push(edades[i]);
    }

    // Ordenar manualmente con algoritmo de burbuja
    for (let i = 0; i < copia.length - 1; i++) {
        for (let j = 0; j < copia.length - i - 1; j++) {
            if (copia[j] > copia[j + 1]) {
                const temp = copia[j];
                copia[j] = copia[j + 1];
                copia[j + 1] = temp;
            }
        }
    }

    let mediana;
    const mitad = Math.floor(copia.length / 2);
    if (copia.length % 2 === 0) {
        mediana = (copia[mitad - 1] + copia[mitad]) / 2;
    } else {
        mediana = copia[mitad];
    }

    console.log(`5. Mediana de edades: ${mediana}`);
}
calcularMediana([25, 30, 22, 28, 26, 24, 27, 29, 31, 23]);
