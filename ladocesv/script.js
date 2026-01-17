const drops = [
  {
    nombre: "DROP 01 – Corinthians Total-90",
    precio: "$40",
    imagen: "img/corinthians.jpg",
    estado: "Disponible"
  },{
    nombre: "DROP 01 – Corinthians Total-90",
    precio: "$40",
    imagen: "img/corinthians.jpg",
    estado: "Disponible"
  },{
    nombre: "DROP 01 – Corinthians Total-90",
    precio: "$40",
    imagen: "img/corinthians.jpg",
    estado: "Disponible"
  },{
    nombre: "DROP 01 – Corinthians Total-90",
    precio: "$40",
    imagen: "img/corinthians.jpg",
    estado: "Disponible"
  },
 
  
];

const catalogo = document.getElementById("catalogo");

drops.forEach(drop => {
  catalogo.innerHTML += `
    <div class="item ${drop.estado === "Sold Out" ? "sold" : ""}">
      <div class="img-wrap">
        <img src="${drop.imagen}" alt="${drop.nombre}">
      </div>
      <div class="info">
        <p class="nombre">${drop.nombre}</p>
        <p class="precio">${drop.precio}</p>
      </div>
    </div>
  `;
});
