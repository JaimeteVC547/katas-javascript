const url = 'https://thronesapi.com/api/v2/Characters';

const select$$ = document.querySelector('#character-list');
const img$$ = document.querySelector('.character-image');

// Función asíncrona para obtener los personajes
async function getCharacters() {
    try {
        const response = await fetch(url);
        const characters = await response.json();
        
        fillSelect(characters);
    } catch (error) {
        console.error("Error al obtener los datos de los personajes:", error);
    }
}

// Función encargada de meter las opciones dentro del elemento <select>
function fillSelect(charactersList) {
    charactersList.forEach(character => {
        const option$$ = document.createElement('option');
        option$$.value = character.imageUrl; // Guardamos la URL de la imagen en el valor de la opción
        option$$.textContent = character.fullName; // Nombre visible para el usuario
        select$$.appendChild(option$$);
    });
}

// Evento change: se ejecuta cuando el usuario selecciona un personaje diferente
select$$.addEventListener('change', (event) => {
    img$$.src = event.target.value;
});

// Arrancamos la llamada a la API
getCharacters();