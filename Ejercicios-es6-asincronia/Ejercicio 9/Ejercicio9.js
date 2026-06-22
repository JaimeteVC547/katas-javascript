// Función utilitaria para calcular un número entero aleatorio comprendido entre min y max
function getRandomId(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Función asíncrona principal para traer un Pokémon de la primera generación
async function getRandomPokemon() {
    const randomId = getRandomId(1, 151);
    const url = `https://pokeapi.co/api/v2/pokemon/${randomId}`;

    try {
        const response = await fetch(url);
        const pokemonData = await response.json();

        // Obtenemos la URL de la imagen del artwork oficial
        const pokemonImage = pokemonData.sprites.other['official-artwork'].front_default;

        // Asignamos la imagen a la etiqueta correspondiente del DOM
        const img$$ = document.querySelector('.random-image');
        img$$.src = pokemonImage;
        
    } catch (error) {
        console.error("Error al obtener los datos del Pokémon:", error);
    }
}

// Invocamos la función directamente al arrancar el script
getRandomPokemon();