/* Crea una función que reciba un array de objetos representando a varios miembros de los X-Men y 
su año de aparición. La función debe retornar el miembro más antiguo.
Utiliza este array para probar tu función. */

const xMen = [
  { name: 'Wolverine', year: 1974 },
  { name: 'Cyclops', year: 1963 },
  { name: 'Storm', year: 1975 },
  { name: 'Phoenix', year: 1963 },
  { name: 'Beast', year: 1963 },
  { name: 'Gambit', year: 1990 },
  { name: 'Nightcrawler', year: 1975 },
  { name: 'Magneto', year: 1963 },
  { name: 'Professor X', year: 1963 },
  { name: 'Mystique', year: 1978 }
];

/* En este caso tenemos un empate entre 5 xmen que tienen el año más antiguo (1963), pero la función nos devolverá 
el primero que encuentre, es decir, Cyclops */
function findOldestXMen(xMenList) {
    let oldestxMen = xMen[0];
    for (const men of xMenList) {
        if (oldestxMen.year > men.year) {
            oldestxMen = men;
        }
    }
    return oldestxMen.name;
}

console.log(findOldestXMen(xMen));