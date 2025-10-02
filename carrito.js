const productos=[
    new Producto("Ropa 1",50.00),
    
];

let cargarApp=()=>{
    cargarProductos();
}

let totalPrecio=()=>{
    let totalPrecio=0;
    for(let producto of productos){
        totalPrecio+=producto.precio;
    }
    return totalPrecio;
}

let cargarTotal=()=>{
    let total=totalPrecio();
    document.getElementById("cart-total").innerHTML=formatoMoneda(total);
}

const cargarProductos=()=>{
    let productoHTML='';
    for(let producto of productos){
        productoHTML += crearProductoHTML(producto);
    }
    document.getElementById("carrito-compras").innerHTML=productoHTML;
}

const crearProductoHTML=(producto)=>{
    let productoHTML=`
        <div class="item">
                <img src="/img/Niños/Ropa/1.webp" alt="Producto 1">
                <div class="details">
                  <div class="producto"><a href=""><b>${producto.nombre}</b></a></div>
                  <div class="price">${formatoMoneda(producto.precio)}</div>
                  <button onclick="eliminarDeCarrito(${producto.idProducto})">Eliminar del Carrito</button>
                </div>
              </div>`;
    return productoHTML;
}

const eliminarDeCarrito=(idProducto)=>{
    let indiceEliminar=productos.findIndex(producto=>producto.idProducto===idProducto);
    productos.splice(indiceEliminar,1);
    cargarProductos();
}

const formatoMoneda=(valor)=>{
    return valor.toLocaleString("es-MX",{style:"currency", currency:"MXN", minimumFractionDigits:2});
}
