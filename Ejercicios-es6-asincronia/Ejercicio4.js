// 4.1 Valores mayores que 18
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const adultAges = ages.filter(age => age > 18);
console.log(adultAges);

// 4.2 Valores que sean pares
const evenAges = ages.filter(age => age % 2 === 0);
console.log(evenAges);

// 4.3 Streamers que jueguen a 'League of Legends'
const streamers = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const lolStreamers = streamers.filter(streamer => streamer.gameMorePlayed === 'League of Legends');
console.log(lolStreamers);

// 4.4 Streamers que incluyan la letra 'u' en su nombre
const streamersWithU = streamers.filter(streamer => streamer.name.includes('u'));
console.log(streamersWithU);

// 4.5 Streamers con 'Legends' en juego, y pasar juego a MAYÚSCULAS si tienen más de 35 años
const legendsStreamers = streamers.filter(streamer => {
    if (streamer.gameMorePlayed.includes('Legends')) {
        if (streamer.age > 35) {
            streamer.gameMorePlayed = streamer.gameMorePlayed.toUpperCase();
        }
        return true;
    }
    return false;
});
console.log(legendsStreamers);