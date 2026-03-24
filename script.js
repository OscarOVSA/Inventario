let inventario = [
{ id:1, nombre:"Laptop", categoria:"Tecnologia", precio:500000, stock:5 },
{ id:2, nombre:"Mouse", categoria:"Accesorios", precio:10000, stock:10 }
];

const form = document.getElementById("formProducto");
const tabla = document.getElementById("tabla");
const total = document.getElementById("total");

const impuesto = 0.19;

// generar ID automático
function generarId(){
let max = 0;

for(let i=0;i<inventario.length;i++){
if(inventario[i].id > max){
max = inventario[i].id;
}
}

return max + 1;
}

// formatear nombre
function formatearNombre(nombre){
return nombre.trim().toLowerCase()
.split(" ")
.map(p=> p.charAt(0).toUpperCase()+p.slice(1))
.join(" ");
}

// agregar producto
function agregarProducto(nombre,categoria,precio,stock){

if(nombre=="" || categoria=="" || precio<=0 || stock<0){
alert("Datos invalidos");
return;
}

const producto = {
id: generarId(),
nombre: formatearNombre(nombre),
categoria: categoria,
precio: Math.round(precio),
stock: stock
};

inventario.push(producto);
render();
}

// eliminar
function eliminarProducto(id){

inventario = inventario.filter(p=> p.id != id);
render();
}

// actualizar
function actualizarProducto(id){

let producto = inventario.find(p=> p.id==id);

let nombre = prompt("Nuevo nombre", producto.nombre);
let precio = prompt("Nuevo precio", producto.precio);

producto.nombre = formatearNombre(nombre);
producto.precio = Math.round(precio);

render();
}

// calcular total
function calcularTotal(){

let suma = 0;

for(let i=0;i<inventario.length;i++){
suma += inventario[i].precio * inventario[i].stock;
}

return suma;
}

// renderizar tabla
function render(){

tabla.innerHTML="";

inventario.forEach(p=>{

let impuestoCalc = Math.round(p.precio * impuesto);

tabla.innerHTML += `
<tr>
<td>${p.id}</td>
<td>${p.nombre}</td>
<td>${p.categoria}</td>
<td>$${p.precio}</td>
<td>${p.stock}</td>
<td>
<button onclick="actualizarProducto(${p.id})">Editar</button>
<button onclick="eliminarProducto(${p.id})">Eliminar</button>
</td>
</tr>
`;

});

total.textContent = "$" + calcularTotal();
}

// evento formulario
form.addEventListener("submit", function(e){

e.preventDefault();

const nombre = document.getElementById("nombre").value;
const categoria = document.getElementById("categoria").value;
const precio = parseFloat(document.getElementById("precio").value);
const stock = parseInt(document.getElementById("stock").value);

agregarProducto(nombre,categoria,precio,stock);

form.reset();

});

render();