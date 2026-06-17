// script.js

let productos = JSON.parse(localStorage.getItem("productos")) || [];

let editando = null;

let grafico;

mostrarProductos();

crearGrafico();

function agregarProducto(){

  const nombre = document.getElementById("nombre").value;

  const categoria = document.getElementById("categoria").value;

  const precio = document.getElementById("precio").value;

  const stock = document.getElementById("stock").value;

  if(
    nombre === "" ||
    categoria === "" ||
    precio === "" ||
    stock === ""
  ){
    alert("Completa todos los campos");
    return;
  }

  if(editando){

    const producto = productos.find(
      p => p.id === editando
    );

    producto.nombre = nombre;
    producto.categoria = categoria;
    producto.precio = precio;
    producto.stock = stock;

    editando = null;

  }else{

    productos.push({

      id: Date.now(),

      nombre,
      categoria,
      precio,
      stock

    });
  }

  localStorage.setItem(
    "productos",
    JSON.stringify(productos)
  );

  limpiarCampos();

  mostrarProductos();

  crearGrafico();
}

function mostrarProductos(){

  const tabla = document.getElementById(
    "tablaProductos"
  );

  tabla.innerHTML = "";

  productos.forEach((producto)=>{

    const estado = producto.stock > 0

      ? '<span class="disponible">Disponible</span>'

      : '<span class="agotado">Agotado</span>';

    tabla.innerHTML += `

      <tr>

        <td>${producto.nombre}</td>

        <td>${producto.categoria}</td>

        <td>${producto.precio} Bs</td>

        <td>${producto.stock}</td>

        <td>${estado}</td>

        <td>

          <button 
            class="btn-editar"
            onclick="editarProducto(${producto.id})"
          >
            Editar
          </button>

          <button 
            class="btn-eliminar"
            onclick="eliminarProducto(${producto.id})"
          >
            Eliminar
          </button>

        </td>

      </tr>

    `;
  });
}

function eliminarProducto(id){

  productos = productos.filter(
    p => p.id !== id
  );

  localStorage.setItem(
    "productos",
    JSON.stringify(productos)
  );

  mostrarProductos();

  crearGrafico();
}

function editarProducto(id){

  const producto = productos.find(
    p => p.id === id
  );

  document.getElementById("nombre").value =
    producto.nombre;

  document.getElementById("categoria").value =
    producto.categoria;

  document.getElementById("precio").value =
    producto.precio;

  document.getElementById("stock").value =
    producto.stock;

  editando = id;
}

function limpiarCampos(){

  document.getElementById("nombre").value = "";

  document.getElementById("categoria").value = "";

  document.getElementById("precio").value = "";

  document.getElementById("stock").value = "";
}

function buscarProducto(){

  const input = document
    .getElementById("busqueda")
    .value
    .toLowerCase();

  const filas = document.querySelectorAll(
    "#tablaProductos tr"
  );

  filas.forEach((fila)=>{

    fila.style.display = fila.textContent
      .toLowerCase()
      .includes(input)

      ? ""

      : "none";
  });
}

function cambiarModo(){

  document.body.classList.toggle(
    "light-mode"
  );
}

function crearGrafico(){

  const categorias = {};

  productos.forEach((producto)=>{

    if(categorias[producto.categoria]){

      categorias[producto.categoria]++;

    }else{

      categorias[producto.categoria] = 1;
    }
  });

  const labels = Object.keys(categorias);

  const datos = Object.values(categorias);

  const ctx = document
    .getElementById("graficoCategorias")
    .getContext("2d");

  if(grafico){

    grafico.destroy();
  }

  grafico = new Chart(ctx, {

    type:"pie",

    data:{

      labels: labels,

      datasets:[{

        data: datos,

        backgroundColor:[

          "#ff7b00",
          "#ff9500",
          "#ffb347",
          "#ffcc80",
          "#ffa726"

        ]

      }]
    },

    options:{
      responsive:true
    }
  });
}
