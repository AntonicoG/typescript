"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Importamos las tres funciones desde nuestro archivo local.
const math_utils_1 = require("./math-utils");
// 1. Conjunto de datos normales con un valor extremo (250) para probar el filtro
const tiemposDeRespuestaMs = [45, 50, 48, 52, 49, 250];
// 2. Array vacío para comprobar que nuestros casos límite no rompen el programa
const datosVacios = [];
console.log("=== PRUEBA CON DATOS REALES ===");
console.log("Datos originales:", tiemposDeRespuestaMs);
// Ejecutamos las funciones y guardamos los resultados
const media = (0, math_utils_1.calcularMedia)(tiemposDeRespuestaMs);
const mediana = (0, math_utils_1.calcularMediana)(tiemposDeRespuestaMs);
// Filtramos los datos que se alejen más de 50 ms de la media
const datosLimpios = (0, math_utils_1.filtrarAtipicos)(tiemposDeRespuestaMs, 50);
console.log("Media:", media); // Salida esperada: 82.333... (inflada por el 250)
console.log("Mediana:", mediana); // Salida esperada: 49.5 (mucho más representativa)
console.log("Sin atípicos:", datosLimpios); // Salida esperada: [45, 50, 48, 52, 49]
console.log("\n=== PRUEBA DE CASOS LÍMITE ===");
console.log("Media de array vacío:", (0, math_utils_1.calcularMedia)(datosVacios)); // Salida esperada: null
console.log("Mediana de array vacío:", (0, math_utils_1.calcularMediana)(datosVacios)); // Salida esperada: null
console.log("Filtrar array vacío:", (0, math_utils_1.filtrarAtipicos)(datosVacios, 10)); // Salida esperada: []
