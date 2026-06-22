const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

// Creamos un contenedor principal (un div) para centrarlo todo y darle cuerpo de web
const webContainer = document.createElement("div");

// Creamos un título principal para la página (h1)
const mainTitle = document.createElement("h1");
mainTitle.textContent = "Mi Colección de Álbumes de Metal";

// Creamos la lista ul
const ulAlbums = document.createElement("ul");


for (let i = 0; i < albums.length; i++) {
    const li = document.createElement("li");
    li.textContent = albums[i];
    
    // Le damos un diseño elegante a cada elemento de la lista (tarjetas)
    li.style.padding = "15px";
    li.style.margin = "10px 0";
    li.style.backgroundColor = "#2a2a2a";
    li.style.borderRadius = "6px";
    li.style.borderLeft = "5px solid #ff4757"; 
    li.style.listStyle = "none"; // Quitamos los puntitos feos de la lista
    ulAlbums.appendChild(li);
}

// Aplicamos estilos al contenedor y al título
// Estilos del cuerpo de la página (ponemos el fondo oscuro)
document.body.style.backgroundColor = "#1a1a1a";
document.body.style.color = "#ffffff";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.padding = "40px";

// Estilos del contenedor principal
webContainer.style.maxWidth = "600px";
webContainer.style.margin = "0 auto"; 
webContainer.style.backgroundColor = "#222222";
webContainer.style.padding = "30px";
webContainer.style.borderRadius = "12px";
webContainer.style.boxShadow = "0 4px 15px rgba(0,0,0,0.5)";

// Estilos del título
mainTitle.style.textAlign = "center";
mainTitle.style.marginBottom = "30px";
mainTitle.style.color = "#ff4757";

// 4. Enganchamos todo en orden
webContainer.appendChild(mainTitle);
webContainer.appendChild(ulAlbums);
document.body.appendChild(webContainer);