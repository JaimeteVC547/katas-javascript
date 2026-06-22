/* Calcular un promedio es una tarea extremadamente común, así que prueba a implementar esa funcionalidad en la siguiente función.
Puedes usar este array para probarla: */

const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(numberList) {
    let suma = 0;
    let media = 0;
    for (let i = 0; i < numberList.length; i++) {
        suma += numberList[i];
    }
    media = suma / numberList.length;
    return media;
}

let result = average(numbers);
console.log(result);