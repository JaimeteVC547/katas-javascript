/* Desarrolla una función que busque en un array de objetos representando mutantes si existe alguno con un poder
específico y retorne un mensaje indicando si fue encontrado o no.
Considera el caso de múltiples mutantes con el mismo poder. */

const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(list, power) {
    let contador = 0;
    
    for (const mutant of list) {
        if (mutant.power === power) {
            contador++;
        }
    }

    if (contador > 0) {
        return "Sí que hay algún mutante con ese poder, en concreto hay " + contador;
    } else {
        return "No se ha encontrado ningún mutante con ese poder";
    }
}

const resultado = findMutantByPower(mutants, "telekinesis");

console.log(resultado);