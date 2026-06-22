// Apartado 3.1
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ulCountries = document.createElement("ul");

for (let i = 0; i < countries.length; i++) {
    const li = document.createElement("li");
    li.textContent = countries[i];
    ulCountries.appendChild(li);
}
document.body.appendChild(ulCountries);

// Apartado 3.2
const elementoAEliminar = document.querySelector(".fn-remove-me");
if (elementoAEliminar) {
    elementoAEliminar.remove();
}

// Apartado 3.3
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const divPrintHere = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement("ul");

for (let i = 0; i < cars.length; i++) {
    const li = document.createElement("li");
    li.textContent = cars[i];
    ulCars.appendChild(li);
}
divPrintHere.appendChild(ulCars);

// Apartado 3.4
const countriesObjects = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

for (let i = 0; i < countriesObjects.length; i++) {
    const divCountry = document.createElement("div");
    // Añadimos una clase identificativa para que los apartados 3.5 y 3.6 sean más fáciles de gestionar
    divCountry.classList.add("country-container");

    const h4 = document.createElement("h4");
    h4.textContent = countriesObjects[i].title;

    const img = document.createElement("img");
    img.src = countriesObjects[i].imgUrl;

    divCountry.appendChild(h4);
    divCountry.appendChild(img);
    document.body.appendChild(divCountry);
}

// Apartado 3.5
const btnDeleteLast = document.createElement("button");
btnDeleteLast.textContent = "Eliminar último elemento";

btnDeleteLast.addEventListener("click", function() {
    const allCountryDivs = document.querySelectorAll(".country-container");
    if (allCountryDivs.length > 0) {
        allCountryDivs[allCountryDivs.length - 1].remove();
    }
});
document.body.appendChild(btnDeleteLast);

// Apartado 3.6
const allCountryDivs = document.querySelectorAll(".country-container");

allCountryDivs.forEach(function(div) {
    const btnDeleteThis = document.createElement("button");
    btnDeleteThis.textContent = "Eliminar este elemento";

    btnDeleteThis.addEventListener("click", function() {
        div.remove();
    });

    div.appendChild(btnDeleteThis);
});