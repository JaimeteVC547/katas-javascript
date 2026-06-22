// 3.1 Obtener array solo con los nombres
const users = [
    {id: 1, name: 'Abel'},
    {id: 2, name: 'Julia'},
    {id: 3, name: 'Pedro'},
    {id: 4, name: 'Amanda'}
];
const namesOnly = users.map(user => user.name);
console.log(namesOnly);

// 3.2 Cambiar nombre a 'Anacleto' si empieza por 'A'
const modifiedNames = users.map(user => {
    if (user.name.startsWith('A')) {
        return 'Anacleto';
    }
    return user.name;
});
console.log(modifiedNames);

// 3.3 Añadir ' (Visitado)' si la propiedad isVisited es true
const cities = [
    {isVisited: true, name: 'Tokyo'},
    {isVisited: false, name: 'Madagascar'},
    {isVisited: true, name: 'Amsterdam'},
    {isVisited: false, name: 'Seul'}
];
const visitedCities = cities.map(city => {
    if (city.isVisited === true) {
        return city.name + ' (Visitado)';
    }
    return city.name;
});
console.log(visitedCities);