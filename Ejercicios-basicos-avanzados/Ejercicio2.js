//Apartado 1
const jedi = {nombre: "Luke Skywalker", edad: 19};

jedi.edad = 25; //Cambiamos el valor de la edad

console.log(Object.values(jedi));

//Apartado 2
let nombre = "Leia";
let apellido = "Organa";
let edad = 20;

console.log(`Soy ${nombre} ${apellido}, tengo ${edad} años y soy una princesa de Alderaan.`);

//Apartado 3
const sable1 = {nombre: "Shoto de Yoda", precio: 1500};
const sable2 = {nombre: "Sable de Darth Vader", precio: 2000};

let sumaSables = sable1.precio + sable2.precio;
console.log(sumaSables);

//Apartado 4
let precioBaseGlobal = 10000;
precioBaseGlobal = 25000;

const nave1 = {nombre: "Ala-X", precioBase: 50000, precioFinal: 60000};
const nave2 = {nombre: "Halcón Milenario", precioBase: 70000, precioFinal: 80000};

nave1.precioFinal = nave1.precioBase + precioBaseGlobal;
nave2.precioFinal = nave2.precioBase + precioBaseGlobal;

console.log(nave1.precioFinal);
console.log(nave2.precioFinal);
