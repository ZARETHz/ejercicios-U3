
console.log("--- 1. some() ---");
const numeros = [3, 7, 10, 18, 21];

const hayMayorQue15 = numeros.some(numero => numero > 15);
console.log("¿Hay algún número mayor que 15?", hayMayorQue15); // true

// 2. Verifica si algún número es par
const hayAlgunPar = numeros.some(numero => numero % 2 === 0);
console.log("¿Hay algún número par?", hayAlgunPar); 
console.log("\n"); 



console.log("--- 2. every() ---");
const edades = [18, 22, 30, 25, 19];

// 1. Verifica si todos son mayores o iguales a 18
const todosMayoresDeEdad = edades.every(edad => edad >= 18);
console.log("¿Todos son mayores o iguales a 18?", todosMayoresDeEdad); 

// 2. Verifica si todos son números pares
const todosSonPares = edades.every(edad => edad % 2 === 0);
console.log("¿Todos son números pares?", todosSonPares); 
console.log("\n");



console.log("--- 3. fill() ---");
let letras = ['a', 'b', 'c', 'd', 'e'];

// 1. Rellena las tres primeras posiciones con 'x'
const letras_ej1 = [...letras].fill('x', 0, 3); 
console.log("Rellenas las 3 primeras con 'x':", letras_ej1); 

// 2. Rellena desde la posición 2 hasta la 4 con 'z'
const letras_ej2 = [...letras].fill('z', 2, 4); 
console.log("Rellenas de 2 a 4 con 'z':", letras_ej2); 
console.log("\n");




console.log("--- 4. filter() ---");
const productos = [
    { nombre: 'Laptop', precio: 1200 },
    { nombre: 'Mouse', precio: 25 },
    { nombre: 'Teclado', precio: 75 },
    { nombre: 'Monitor', precio: 300 }
];

// 1. Filtra los productos que cuesten más de 100
const caros = productos.filter(producto => producto.precio > 100);
console.log("Productos de más de 100:", caros);

// 2. Filtra los productos cuyo nombre tenga más de 5 letras
const nombresLargos = productos.filter(producto => producto.nombre.length > 5);
console.log("Productos con nombre de más de 5 letras:", nombresLargos);
console.log("\n");



console.log("--- 5. find() ---");
const alumnos = [
    { nombre: 'Ana', edad: 17 },
    { nombre: 'Luis', edad: 20 },
    { nombre: 'Carmen', edad: 19 }
];

// 1. Encuentra al primer alumno mayor de 18 años
const primerMayor = alumnos.find(alumno => alumno.edad > 18);
console.log("Primer alumno mayor de 18:", primerMayor); 

// 2. Encuentra al alumno cuyo nombre sea 'Luis'
const alumnoLuis = alumnos.find(alumno => alumno.nombre === 'Luis');
console.log("Alumno 'Luis':", alumnoLuis);
console.log("\n");



console.log("--- 6. findIndex() ---");
const frutas = ['manzana', 'plátano', 'pera', 'fresa', 'uva'];

// 1. Encuentra el índice de 'pera'
const indexPera = frutas.findIndex(fruta => fruta === 'pera');
console.log("Índice de 'pera':", indexPera); // 2

// 2. Encuentra el índice de la primera fruta con más de 5 letras
const indexFrutaLarga = frutas.findIndex(fruta => fruta.length > 5);
console.log("Índice de primera fruta larga:", indexFrutaLarga); 
console.log("\n");




console.log("--- 7. Set ---");
const numerosDuplicados = [1, 2, 2, 3, 4, 4, 5];

// 1. Crea un Set para eliminar los duplicados
const miSet = new Set(numerosDuplicados);
console.log("Set (valores únicos):", miSet);

// 2. Convierte el Set nuevamente a un arreglo sin duplicados
const sinDuplicados = [...miSet];
console.log("Arreglo sin duplicados:", sinDuplicados);

// 3. Agrega un nuevo número al Set y verifica si ya existe
miSet.add(6); 
miSet.add(3); 
console.log("Set modificado:", miSet);
console.log("¿Existe el 4?", miSet.has(4)); 
console.log("¿Existe el 10?", miSet.has(10)); 
console.log("\n");




console.log("--- 8. todo junto ---");

const personas = [
    { nombre: 'Ana', edad: 25, ciudad: 'Madrid' },
    { nombre: 'Luis', edad: 17, ciudad: 'México' },
    { nombre: 'Carmen', edad: 30, ciudad: 'Bogotá' },
    { nombre: 'Pedro', edad: 19, ciudad: 'México' }
];
console.log("Arreglo de personas:", personas);

// 1. Filtra las personas mayores de 18 años.
const mayoresDe18 = personas.filter(p => p.edad > 18);
console.log("Mayores de 18:", mayoresDe18);

// 2. Usa some() para saber si hay alguien de "Madrid".
const alguienDeMadrid = personas.some(p => p.ciudad === 'Madrid');
console.log("¿Alguien de Madrid?", alguienDeMadrid);

// 3. Usa every() para verificar si todos son mayores de edad (>= 18).
const todosMayores = personas.every(p => p.edad >= 18);
console.log("¿Todos son mayores de edad?", todosMayores); 

// 4. Usa find() para obtener la primera persona de "México".
const primeraPersonaMexico = personas.find(p => p.ciudad === 'México');
console.log("Primera persona de México:", primeraPersonaMexico);

// 5. Usa findIndex() para obtener la posición de alguien llamado "Ana".
const indexDeAna = personas.findIndex(p => p.nombre === 'Ana');
console.log("Posición de Ana:", indexDeAna); 