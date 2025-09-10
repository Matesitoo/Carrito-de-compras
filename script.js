const productos = [
    {id:1, nombre:"CasanCream 480g", precio:6200, imagen:"Imagenes/Casancream.jpeg"},
    {id:2, nombre:"Danette 95g", precio:4500, imagen:"Imagenes/Danette2.jpg"},
    {id:3, nombre:"Dulce de leche 400g", precio:2100, imagen:"Imagenes/DulceS.webp"},
    {id:4, nombre:"Leche 1l", precio:1800, imagen:"Imagenes/LecheS.webp"},
    {id:5, nombre:"Nutella 350g", precio:8350, imagen:"Imagenes/Nutella.jpg"}
]


let carrito = JSON.parse(localStorage.getItem("carrito")) || []


function guardarCarrito(){ localStorage.setItem("carrito", JSON.stringify(carrito)) }


function mostrarProductos(){
    const cont = document.getElementById("productos")
    cont.innerHTML = ""
    productos.forEach(p => {
        const div = document.createElement("div")
        div.className = "card"
        div.innerHTML = `<img src="${p.imagen}"><h3>${p.nombre}</h3><p>$${p.precio}</p><button onclick='agregar(${p.id})'>Agregar</button>`
        cont.appendChild(div)
    })
}


function mostrarCarrito(){
    const lista = document.getElementById("carrito")
    lista.innerHTML = ""
    let total = 0
    carrito.forEach(item => {
        const li = document.createElement("li")
        li.textContent = `${item.nombre} x${item.cantidad} - $${(item.precio*item.cantidad).toFixed(2)}`
        lista.appendChild(li)
        total += item.precio * item.cantidad
    })
    document.getElementById("total").textContent = total.toFixed(2)
}


function agregar(id){
    const prod = productos.find(p => p.id === id)
    const existe = carrito.find(i => i.id === id)
    if(existe){
        existe.cantidad++
    } else {
        carrito.push({...prod, cantidad:1})
    }
    guardarCarrito()
    mostrarCarrito()
}

mostrarProductos()
mostrarCarrito()

document.getElementById("btn-comprar").addEventListener("click", () => {
  let total = parseFloat(document.getElementById("total").textContent)
  if(total > 0){
    alert(`Gracias por comprar, gastaste: $${total.toFixed(2)}`)
    carrito = []
    guardarCarrito()
    mostrarCarrito()
  } else {
    alert("El carrito esta vacio.")
  }
})