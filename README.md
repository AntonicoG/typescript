![TypeScript](https://shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=TypeScript&logoColor=FFF) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)

# 📘 TypeScript — Módulos 1 y 2

> Repositorio de prácticas de TypeScript estricto: utilidades estadísticas, modelado de dominio, uniones discriminadas y cliente de red genérico.

Proyecto organizado en dos módulos progresivos desarrollado con **TypeScript** y **Node.js**. Abarca desde el tipado estricto de funciones matemáticas y gestión de casos límite hasta la arquitectura de acceso a datos mediante interfaces con `readonly`, uniones discriminadas con análisis exhaustivo (`never`) y genéricos (`<T>`).

| Recurso | URL |
| :--- | :--- |
| Repositorio | [GitHub](https://github.com/AntonicoG/typescript) |

---

## Características

* **Análisis estadístico tipado (Módulo 1):** Implementación de `calcularMedia`, `calcularMediana` y `filtrarAtipicos` con gestión explícita de arrays vacíos (`number | null`), *type narrowing* y preservación de inmutabilidad en la ordenación.
* **Modelado de dominio estricto (Módulo 2):** Entidades universitarias (`Estudiante` y `Asignatura`) con identificadores inmutables mediante `readonly`.
* **Uniones discriminadas y exhaustividad:** Tipo `EstadoMatricula` con variantes exactas (`ACTIVA`, `SUSPENDIDA`, `FINALIZADA`) evaluado en `generarReporte()` mediante `switch` y comprobación exhaustiva con `never` (`assertNever`).
* **Cliente de datos genérico (`ApiClient`):** Simulación asíncrona de peticiones HTTP con `setTimeout` y promesas tipadas mediante `obtenerRecurso<T>(endpoint): Promise<RespuestaAPI<T>>`.
* **Documentación técnica:** Justificación arquitectónica en Markdown sobre `interface` frente a `type` y abstracción de red con genéricos.

---

## Tecnologías

| Lenguaje / Entorno | Uso |
| :--- | :--- |
| TypeScript | Tipado estático estricto, genéricos, uniones discriminadas y `never` |
| JavaScript (ES2022) | Código final transpilado en la carpeta `dist/` |
| Node.js | Entorno de ejecución para pruebas y compilación |

| Auxiliares | Uso |
| :--- | :--- |
| `tsx` | Ejecución directa de archivos `.ts` en desarrollo |
| `tsc` | Compilador oficial de TypeScript y verificación de tipos |
| Git & GitHub | Control de versiones |

---

## Estructura del proyecto

```text
typescript/
├── modulo-1/                       # Módulo 1: Fundamentos y tipado estricto
│   ├── src/
│   │   ├── math-utils.ts           # Funciones estadísticas (media, mediana, atípicos)
│   │   └── index.ts                # Punto de entrada y pruebas con datos reales/límite
│   ├── dist/                       # Código JavaScript compilado (ignorado en Git)
│   └── tsconfig.json               # Configuración del compilador TypeScript
├── modulo-2/                       # Módulo 2: Arquitectura de acceso a datos
│   ├── docs/
│   │   └── arquitectura-datos.md   # Documentación de decisiones de modelado
│   └── src/
│       ├── domain/
│       │   └── types/
│       │       ├── entidades.ts    # Interfaces Estudiante y Asignatura (readonly)
│       │       └── matricula.ts    # Unión discriminada EstadoMatricula y generarReporte()
│       ├── services/
│       │   └── api-client.ts       # Clase ApiClient y RespuestaAPI<T>
│       └── index.ts                # Pruebas del cliente genérico y reportes
├── .gitignore                      # Excluye node_modules/, dist/ y .env
└── README.md                       # Documentación del repositorio
```

---

## Descargar y ejecutar

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/AntonicoG/typescript.git
   cd typescript
   ```

2. **Ejecutar Módulo 1:**

   ```bash
   cd modulo-1
   npm install
   npx tsx src/index.ts
   ```
   Para compilar a JavaScript puro en `dist/`:
   ```bash
   npx tsc
   node dist/index.js
   ```

3. **Ejecutar Módulo 2:**

   ```bash
   cd ../modulo-2
   npm install
   npx tsx src/index.ts
   ```

---

*Desarrollado por **Antonio G.** — Prácticas TypeScript — 2026*
