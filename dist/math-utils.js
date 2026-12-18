"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularMedia = calcularMedia;
exports.calcularMediana = calcularMediana;
exports.filtrarAtipicos = filtrarAtipicos;
// La palabra 'export' permite que estas funciones puedan ser importadas y usadas en otros archivos.
/*. CALCULAR MEDIA: Recibe un array de números ('number[]') y devuelve un número o null ('number | null').*/
function calcularMedia(numeros) {
    // Caso límite: si la longitud del array es 0 (está vacío), devolvemos null para evitar dividir por 0.
    if (numeros.length === 0) {
        return null;
    }
    // Usamos el método .reduce() para sumar todos los elementos del array.
    // 'acumulador' guarda la suma parcial, 'valorActual' es el número que se está leyendo en cada vuelta.
    // El '0' del final es el valor inicial del acumulador.
    // TypeScript infiere automáticamente que 'suma' es de tipo 'number'.
    const suma = numeros.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
    // Dividimos la suma total entre la cantidad de elementos y devolvemos el resultado.
    return suma / numeros.length;
}
/*2. CALCULAR MEDIANA: Encuentra el valor central de un conjunto de datos ordenado.*/
function calcularMediana(numeros) {
    // Array vacío, como antes.
    if (numeros.length === 0) {
        return null;
    }
    // Creamos una copia del array usando el operador spread '[...numeros]' para NO alterar el array original.
    // Luego ordenamos de menor a mayor con '(a, b) => a - b'.
    const ordenados = [...numeros].sort((a, b) => a - b);
    // Calculamos el índice central redondeando hacia abajo (ej: si hay 5 elementos, 5 / 2 = 2.5 -> índice 2).
    const mitad = Math.floor(ordenados.length / 2);
    // Comprobamos si la cantidad de elementos es IMPAR usando el operador módulo '%'.
    if (ordenados.length % 2 !== 0) {
        // Si es impar, devolvemos directamente el elemento que está en el centro exacto.
        return ordenados[mitad];
    }
    else {
        // Si es par, hay dos números centrales (mitad - 1 y mitad). Devolvemos el promedio de ambos.
        const valorCentral1 = ordenados[mitad - 1];
        const valorCentral2 = ordenados[mitad];
        return (valorCentral1 + valorCentral2) / 2;
    }
}
/*3. FILTRAR ATÍPICOS (Outliers): Devuelve un nuevo array eliminando los números que se alejen de la media más allá del 'limite'.*/
function filtrarAtipicos(numeros, limite) {
    // Calculamos la media reutilizando nuestra primera función.
    // TypeScript sabe que 'media' puede ser 'number' O 'null'.
    const media = calcularMedia(numeros);
    // Caso límite: si 'media' es null (el array venía vacío) o el límite es negativo (inválido), devolvemos un array vacío '[]'.
    // Además, este 'if' sirve como "Type Guard" (guardia de tipo): a partir de aquí, 
    // TypeScript ya está 100% seguro de que 'media' es un 'number' y no 'null'.
    if (media === null || limite < 0) {
        return [];
    }
    // Usamos .filter() para crear un nuevo array solo con los elementos que cumplan la condición.
    // Math.abs() calcula la distancia positiva entre el número y la media (ignora el signo negativo).
    return numeros.filter((num) => {
        const distancia = Math.abs(num - media);
        return distancia <= limite;
    });
}
