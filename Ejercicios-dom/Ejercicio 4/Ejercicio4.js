// Apartado 4.1
const boton = document.createElement("button");
boton.id = "btnToClick";
boton.textContent = "¡Hazme click!";
document.body.appendChild(boton);

boton.addEventListener("click", function(event) {
    console.log(event);
});

// Apartado 4.2
const inputFocus = document.querySelector(".focus");

// Añadimos el evento 'focus' (se activa al hacer click dentro del input)
inputFocus.addEventListener("focus", function(event) {
    // Accedemos al valor del input con event.target.value 
    console.log(event.target.value);
});

// Apartado 4.3
const inputInputValue = document.querySelector(".value");

// Añadimos el evento 'input' (se activa cada vez que el usuario escribe una letra)
inputInputValue.addEventListener("input", function(event) {
    console.log(event.target.value);
});