// Apartado 2.1
const nuevoDiv = document.createElement("div");
document.body.appendChild(nuevoDiv);

// Apartado 2.2
const nuevoDiv2 = document.createElement("div");
const nuevoParrafo = document.createElement("p");

nuevoDiv2.appendChild(nuevoParrafo);
document.body.appendChild(nuevoDiv2);

// Apartado 2.3
const nuevoDiv3 = document.createElement("div");
for (let i = 0; i < 6; i++) {
    const nuevoParrafo = document.createElement("p");
    nuevoDiv3.appendChild(nuevoParrafo);
}

document.body.appendChild(nuevoDiv3);

// Apartado 2.4
const nuevoParrafo2 = document.createElement("p");
nuevoParrafo2.innerText = "Soy dinámico!";
document.body.appendChild(nuevoParrafo2);

// Apartado 2.5
const h2 = document.querySelector("h2"); // El único error solucionado aquí
h2.innerText = "Wubba Lubba dub dub";

// Apartado 2.6
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const nuevoUl = document.createElement("ul");

for (let i = 0; i < apps.length; i++) {
    const nuevoLi = document.createElement("li");
    nuevoLi.textContent = apps[i];
    nuevoUl.appendChild(nuevoLi);
}

document.body.appendChild(nuevoUl);

// Apartado 2.7
const elementosAEliminar = document.querySelectorAll(".fn-remove-me");

elementosAEliminar.forEach(function(elemento) {
    elemento.remove();
});

// Apartado 2.8
const nuevoParrafo3 = document.createElement("p");
nuevoParrafo3.textContent = "Voy en medio!";
const primerDiv = document.querySelector("div");

primerDiv.after(nuevoParrafo3);

// Apartado 2.9
const divsAIntroducir = document.querySelectorAll("div.fn-insert-here");

for (let i = 0; i < divsAIntroducir.length; i++) {
    const nuevoParrafo4 = document.createElement("p");
    nuevoParrafo4.textContent = "Voy dentro!";
    divsAIntroducir[i].appendChild(nuevoParrafo4);
}
