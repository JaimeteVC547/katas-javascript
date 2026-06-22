/* Valores únicos: Crea una función que reciba por parámetro un array y compruebe si existen elementos duplicados, en caso que existan los 
elimina para retornar un array sin los elementos duplicados.
Pista: puedes generar un nuevo array y devolverlo.
Puedes usar este array para probar tu función: */

const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];

// En vez de generar un nuevo array para resolver este ejercicio he optado por una opción más original
function removeDuplicates(list) {
    for (let i = 0; i < list.length; i ++) {
        for (let j = i + 1; j < list.length; j++) {
            if (list[i] === list[j]) {
                list.splice(j, 1);
                j--;
            }
        }
    }
    return list;
}

let result = removeDuplicates(duplicates);
console.log(result);