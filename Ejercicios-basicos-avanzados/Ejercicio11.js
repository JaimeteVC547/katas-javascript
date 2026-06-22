/* Calcular promedio mezclado: Crea una función que reciba por parámetro un array y cuando es un valor number
lo sume y de lo contrario cuente la longitud del string y lo sume.
Es un poco locura, pero podremos ejercitar nuestra lógica con este ejercicio.
Puedes usar este array para probar tu función: */

const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
    let sumaNumeros = 0;
    let sumaStrings = 0;
    let sumaTotal = 0;
    let media = 0;
    for (let i = 0; i < list.length; i++) {
        if (typeof list[i] == "number") {
            sumaNumeros += list[i];
        } else if (typeof list[i] == "string") {
            sumaStrings += list[i].length;
        } else {
            console.log("Error, el tipo de dato no es ni number ni string.");
        }
    }
    sumaTotal = sumaNumeros + sumaStrings;
    media = sumaTotal / list.length;
    return media;
}

let result = averageWord(mixedElements);
console.log(result);