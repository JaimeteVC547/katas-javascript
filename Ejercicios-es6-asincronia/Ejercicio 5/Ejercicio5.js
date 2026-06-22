const streamers = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

// Seleccionamos el elemento input por su atributo data-function
const input$$ = document.querySelector('[data-function="toFilterStreamers"]');

// Escuchamos el evento input para capturar lo que escribe el usuario en tiempo real
input$$.addEventListener('input', () => {
    const textInput = input$$.value.toLowerCase();

    const filtered = streamers.filter(streamer => {
        return streamer.name.toLowerCase().includes(textInput);
    });

    console.log(filtered);
});