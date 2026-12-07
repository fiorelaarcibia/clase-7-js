class Camiseta {
    constructor(equipo, marca, modelo, precio) {
        this.equipo = equipo;
        this.marca = marca;
        this.modelo = modelo;
        this.precio = Number(precio);
    }
}

const camiseta1 = new Camiseta("Boca Juniors", "Adidas", "Titular", 100000);
const camiseta2 = new Camiseta("River Plate", "Adidas", "Suplente", 100000);
const camiseta3 = new Camiseta("Independiente", "Puma", "Titular", 120000);

const camisetas = [camiseta1, camiseta2, camiseta3];

const inputEquipo = document.getElementById("input-equipo");
const inputMarca = document.getElementById("input-marca");
const inputModelo = document.getElementById("input-modelo");
const inputPrecio = document.getElementById("input-precio");
const btnAgregar = document.getElementById("btn-agregar");
const inputBuscar = document.getElementById("input-buscar");
const contenedorCamisetas = document.getElementById("contenedor-camisetas");
const mensaje = document.getElementById("mensaje");

const mostrarCamisetas = (lista) => {
    contenedorCamisetas.innerHTML = "";

    lista.forEach((camiseta, indice) => {
        contenedorCamisetas.innerHTML += `
            <div class="tarjeta">
                <h3>${camiseta.equipo}</h3>
                <p>Marca: ${camiseta.marca}</p>
                <p>Modelo: ${camiseta.modelo}</p>
                <p>Precio: $${camiseta.precio}</p>
                <button class="btn-eliminar" onclick="eliminarCamiseta(${indice})">Eliminar</button>
            </div>
        `;
    });
}
const eliminarCamiseta = (indice) => {
    camisetas.splice(indice, 1);
    mostrarCamisetas(camisetas);
    mensaje.innerText = "Camiseta eliminada del catalogo.";
}
btnAgregar.addEventListener("click", () => {
    const nuevaCamiseta = new Camiseta(
        inputEquipo.value,
        inputMarca.value,
        inputModelo.value,
        inputPrecio.value
    );

    camisetas.push(nuevaCamiseta);
    mostrarCamisetas(camisetas);

    inputEquipo.value = "";
    inputMarca.value = "";
    inputModelo.value = "";
    inputPrecio.value = "";
    mensaje.innerText = "Camiseta agregada con exito!";
});
inputBuscar.addEventListener("keyup", () => {
    const filtradas = camisetas.filter(camiseta => camiseta.equipo.includes(inputBuscar.value));
    mostrarCamisetas(filtradas);
});
mostrarCamisetas(camisetas);