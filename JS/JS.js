
console.log("--- Archivo main.js conectado correctamente ---");

let nombreProducto = "   teclado gamer   "; 
let precio = 120000;
let cantidad = 2;
let descuento = 10000;
let disponible = true;


function calcularSubtotal(p, c) {
    return p * c;
}

function calcularTotal(sub, desc) {
    return sub - desc;
}


let subtotal = calcularSubtotal(precio, cantidad);
let total = calcularTotal(subtotal, descuento);


let nombreLimpio = nombreProducto.trim();
let nombreMayuscula = nombreLimpio.toUpperCase();

let tienePalabraClave = nombreLimpio.toLowerCase().includes("gamer"); 


let categorias = ["Tecnología", "Periféricos", "Gaming"];
let producto = {
    nombre: nombreLimpio,
    precio: precio,
    cantidad: cantidad,
    disponible: disponible,
    categorias: categorias
};


console.log("=====================================");
console.log(`Producto: ${nombreMayuscula}`);
console.log(`Precio unitario: $${producto.precio}`);
console.log(`Cantidad: ${producto.cantidad}`);
console.log(`Subtotal: $${subtotal}`);
console.log(`Descuento: $${descuento}`);
console.log(`Total a pagar: $${total}`);
console.log(`Producto disponible: ${producto.disponible}`);
console.log(`Contiene palabra clave gamer: ${tienePalabraClave}`);
console.log("=====================================");

console.log(`Primera categoría del producto: ${producto.categorias[0]}`);
console.log(`Cantidad total de categorías: ${producto.categorias.length}`);


console.log("--- Validación de Envío ---");
if (total >= 200000 && disponible === true) {
    console.log("¡Aplica envío gratis!");
} else {
    console.log("No aplica para envío gratis.");
}
console.log("=====================================");