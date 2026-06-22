const videogames = [
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
    {name: 'Assasins Creed Valhalla', genders: ['Aventura', 'RPG'], score: 4.5},
    {name: 'The Last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
];

// 1. Filtramos los videojuegos cuyo género sea 'RPG'
const rpgGames = videogames.filter(game => game.genders.includes('RPG'));

// 2. Calculamos la media de puntuación usando reduce sobre el array filtrado
const rpgScoreSum = rpgGames.reduce((acc, game) => acc + game.score, 0);
const rpgAverage = rpgScoreSum / rpgGames.length;

console.log("Media de los videojuegos RPG:", rpgAverage);