const numeros = [1, 2, 3, 4, 5];

let filtro = numeros.filter((numero) => numero != '2');

console.log(numeros);
console.log(filtro);


let index = numeros.findIndex((numero) => numero === '3');
console.log(index);


let encontrado = numeros.find((numero) => numero === '3');
console.log(encontrado);


let mapeado = numeros.map((numero) => numero + '- mapeado');
console.log(mapeado);


let fil = numeros.fill('0');
console.log(fil);


let some = numeros.some((numero) => numero === '3');
console.log(some);


let every = numeros.every((numero) => numero !== '0');
console.log(every);


let set = new Set(numeros);
console.log(set);

/* función que se encargue de econtrar si existen datos duplicados en una array la funcion debe de devolver cuales son los duplicados */


const arreglo_nombres = ["ana", "juan", "pedro", "maria", "carmen", "ana", "juan"];
const arreglo_numeros = [1, 2, 3, 4, 5];

let duplicados_nombres = arreglo_nombres.filter((item, index) => {
    let primer = arreglo_nombres.findIndex((elemento) => elemento == item);
    return primer != index;
});
let resultado_nombres = [...new Set(duplicados_nombres)];

console.log(arreglo_nombres);


if (resultado_nombres.length == 0) {
    console.log("No hay duplicados");
} else {
    console.log("Los duplicados son: " + resultado_nombres);
}


/* numeros */
let duplicados_numeros = arreglo_numeros.filter((item, index) => {
    let primer = arreglo_numeros.findIndex((elemento) => elemento == item);
    return primer != index;
});
let resultado_numeros = [...new Set(duplicados_numeros)];

console.log(arreglo_numeros);

if (resultado_numeros.length == 0) {
    console.log("No hay duplicados");
} else {
    console.log("Los duplicados son: " + resultado_numeros);
}