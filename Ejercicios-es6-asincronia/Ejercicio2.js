// 2.1 Copia de Array
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsListCopy = [...pointsList];
console.log(pointsListCopy);

// 2.2 Copia de Objeto
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyCopy = {...toy};
console.log(toyCopy);

// 2.3 Juntar dos Arrays
const pointsList1 = [32, 54, 21, 64, 75, 43];
const pointsList2 = [54, 87, 99, 65, 32];
const combinedPoints = [...pointsList1, ...pointsList2];
console.log(combinedPoints);

// 2.4 Fusionar dos Objetos
const toyData = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']};
const fusedToy = {...toyData, ...toyUpdate};
console.log(fusedToy);

// 2.5 Copia eliminando la posición 2 sin modificar el original
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const colorsCopy = [...colors.filter((color, index) => index !== 2)];
console.log(colorsCopy);