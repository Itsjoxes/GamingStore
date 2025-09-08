const CLP = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });



let carrito = [];
try {
    carrito = JSON.parse(localStorage.getItem('carrito')) || [];
} catch (_){
    carrito = [];

}

let users = [
    { nombre: 'admin', email: 'admin@admin', edad: 30, institucion: 'AdminCorp', contrasenna: 'admin123'},
    { nombre: 'gustabo', email: 'gustabo@gmail.com', edad: 10, institucion: 'DuocUC', contrasenna: 'gustavofeo'}
];

// cargar usuarios guardados (si existen) — preservar admin si faltara
try {
    const storedUsers = JSON.parse(localStorage.getItem('users'));
    if (Array.isArray(storedUsers) && storedUsers.length) {
        const hasAdmin = storedUsers.some(u => u.email === 'admin@admin');
        users = storedUsers.slice();
        if (!hasAdmin) users.unshift({ nombre: 'admin', email: 'admin@admin', edad: 30, institucion: 'AdminCorp', contrasenna: 'admin123' });
    }
} catch (e) { /* ignorar */ }

const productos = [
    {   codigo: 'JM001',
        categoria: 'Juegos de Mesa',
        nombre: 'Catan',
        precio: 29990,
        descripcion: 'Un clásico juego de estrategia donde los jugadores compiten por colonizar y expandirse en la isla de Catan. Ideal para 3-4 jugadores y perfecto para noches de juego en familia o con amigos.',
        imagen: 'img/catan.jpg'},

    {  codigo: 'JM002',
        categoria: 'Juegos de Mesa',
        nombre: 'Carcassonne',
        precio: 24990,
        descripcion: 'Un juego de colocación de fichas donde los jugadores construyen el paisaje alrededor de la fortaleza medieval de Carcassonne. Ideal para 2-5 jugadores y fácil de aprender.',
        imagen: 'img/carcasonne.jpg' },

    {codigo: 'AC001',
        categoria: 'Accesorios',
        nombre: 'Controlador Inalámbrico Xbox Series X',
        precio: 59990,
        descripcion: 'Ofrece una experiencia de juego cómoda con botones mapeables y una respuesta táctil mejorada. Compatible con consolas Xbox y PC.',
        imagen: 'img/mandoxbox.png'},

    {codigo: 'AC002',
        categoria: 'Accesorios',
        nombre: 'Auriculares Gamer HyperX Cloud II',
        precio: 79990,
        descripcion: 'Proporcionan un sonido envolvente de calidad con un micrófono desmontable y almohadillas de espuma viscoelástica para mayor comodidad durante largas sesiones de juego.',
        imagen: 'img/AuricularesHyperX.jpg'},

    {codigo: 'CO001',
        categoria: 'Consolas',
        nombre: 'PlayStation 5',
        precio: 549990,
        descripcion: 'La consola de última generación de Sony, que ofrece gráficos impresionantes y tiempos de carga ultrarrápidos para una experiencia de juego inmersiva.'
        ,imagen:'img/play5.jpg'},

    {codigo: 'CG001',
        categoria: 'Computadores Gamer',
        nombre: 'PC Gamer ASUS ROG Strix',
        precio: 1299990,
        descripcion: 'Un potente equipo diseñado para los gamers más exigentes, equipado con los últimos componentes para ofrecer un rendimiento excepcional en cualquier juego.'
        ,imagen:'img/pcgaimer.jpg'},

    {codigo: 'SG001',
        categoria: 'Sillas Gamer',
        nombre: 'Silla Gamer Secretlab Titan',
        precio: 349990,
        descripcion: 'Diseñada para el máximo confort, esta silla ofrece un soporte ergonómico y personalización ajustable para sesiones de juego prolongadas.',
        imagen: 'img/silla.jpg'},

    {codigo: 'MS001',
        categoria: 'Mouse',
        nombre: 'Mouse Gamer Logitech G502 HERO',
        precio: 49990,
        descripcion: 'Con sensor de alta precisión y botones personalizables, este mouse es ideal para gamers que buscan un control preciso y personalización.',
        imagen: 'img/maus.jpg'},

    {codigo: 'MP001',
        categoria: 'Mousepad',
        nombre: 'Mousepad Razer Goliathus Extended Chroma',
        precio: 29990,
        descripcion: 'Ofrece un área de juego amplia con iluminación RGB personalizable, asegurando una superficie suave y uniforme para el movimiento del mouse.',
        imagen: 'img/mauspad.jpg' },
    
    { codigo: 'PP001',
        categoria: 'Poleras Personalizadas',
        nombre: 'Polera Gamer Personalizada \'Level-Up\'',
        precio: 14990, descripcion: 'Una camiseta cómoda y estilizada, con la posibilidad de personalizarla con tu gamer tag o diseño favorito.',
        imagen: 'img/polera.jpg' },
];


const articulosBlog = [
    {Titulo: 'Lanzamientos de Juegos en 2025', Contenido: 'Descubre los juegos más esperados que se lanzarán en 2025, incluyendo títulos de franquicias populares y nuevas IPs que prometen revolucionar la industria.'},
    {Titulo: 'Tendencias en Hardware para Gamers', Contenido: 'Explora las últimas tendencias en hardware para gamers, desde tarjetas gráficas de última generación hasta periféricos innovadores que mejoran la experiencia de juego.'},
    {Titulo: 'Consejos para Mejorar tu Rendimiento en Juegos Competitivos', Contenido: 'Obtén consejos prácticos para mejorar tu rendimiento en juegos competitivos, incluyendo estrategias de juego, configuración de hardware y técnicas de entrenamiento.'},
];


function mostrarArticulosBlog() {
    const contenedorBlog = document.getElementById('blogArticulos');
    if (!contenedorBlog) return;
    contenedorBlog.innerHTML = "";

    articulosBlog.forEach(articulo => {
        const divArticulo = document.createElement('div');
        divArticulo.classList.add('articulo');
        divArticulo.innerHTML = `
             
            <h3>${articulo.Titulo}</h3>
            <p>${articulo.Contenido}</p>
            
        `;
        contenedorBlog.appendChild(divArticulo);
    }); 

};

function cargarProductos(categoria = 'todos') {
    const contenedorProductos = document.getElementById('productos');
    contenedorProductos.innerHTML = ""; 

    productos
        .filter(producto => categoria === 'todos' || producto.categoria === categoria)
        .forEach(producto => {
            const divProducto = document.createElement('div');
            divProducto.classList.add('producto');
            divProducto.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" style="width:200px; height:auto; border-radius:8px;" />
            <h3>${producto.nombre}</h3>
            <p>Precio: ${CLP.format(producto.precio)}</p>
            <button onclick="verDetalleProducto('${producto.codigo}', event)">Ver Detalle</button>
            <button onclick="agregarAlCarrito('${producto.nombre}', ${producto.precio})">Agregar al carrito</button>
            `;
            contenedorProductos.appendChild(divProducto);
        });
}

function verDetalleProducto(codigo, event) {
    const producto = productos.find(p => p.codigo === codigo);
    console.log('Producto encontrado:', producto);

    const popover = document.getElementById('popover');

    if (producto) {
        popover.innerHTML = `
            <strong style="color:gold">${producto.nombre}</strong><br>
            <em style="color: white">${producto.descripcion}</em>
            <p style="color: white">Precio: $${producto.precio.toLocaleString()} CLP</p>
        `;
        popover.style.left = `${event.pageX + 10}px`;
        popover.style.top = `${event.pageY + 10}px`;
        popover.classList.remove('hidden');
    } else {
        popover.innerHTML = "Producto no encontrado";
        popover.classList.remove('hidden');
    }
}


document.addEventListener('click', function(e) {
    const popover = document.getElementById('popover');
    if (!popover.contains(e.target) && !e.target.matches('button')) {
        popover.classList.add('hidden');
    }
});

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarCarrito(); 
}

function actualizarCarrito() {
    const carritoItems = document.getElementById('carritoItems');
    const totalCarrito = document.getElementById('totalCarrito');
    const miniTotal     = document.getElementById('miniTotal');

    if (carritoItems) carritoItems.innerHTML = "";
    
    let total = 0;

    carrito.forEach(item => {
        total += Number(item.precio);
    
        if (carritoItems) {
            const li = document.createElement('li');
            li.textContent = `${item.nombre} - ${CLP.format(item.precio)}`;
            carritoItems.appendChild(li);
        }
    });

    if (miniTotal) miniTotal.textContent = CLP.format(total);
    if (totalCarrito) totalCarrito.textContent = CLP.format(total);
    console.log('carrito', carrito);
}

/* GUARDA EL CARRO Y SE MUESTRA EN TODAS LOS HTML */
function renderizarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarCarrito();
} 


function vaciarCarrito() {
    carrito = [];
    localStorage.removeItem('carrito'); 
    actualizarCarrito();
    alert('Carrito vaciado');
}

const filtroCategoria = document.getElementById('filtroCategoria');
if (filtroCategoria) {
  filtroCategoria.addEventListener('change', e => cargarProductos(e.target.value));
  cargarProductos();
}


document.addEventListener('DOMContentLoaded', () => {
    try { carrito = JSON.parse(localStorage.getItem('carrito')) || []; } catch (e) { carrito = []; }
    actualizarCarrito();

    const botonVaciar = document.getElementById('vaciarCarrito');
    if (botonVaciar) {
        botonVaciar.addEventListener('click', () => {
            if (confirm('¿Deseas vaciar el carrito?')) vaciarCarrito();
        });
    }


    mostrarArticulosBlog();
});


/* LOGIN Y REGISTRO */

function registerUsuario(){
    const nombre = document.getElementById('nombre').value;
    const email  = document.getElementById('email').value;
    const edad   = document.getElementById('edad').value;
    const institucion = document.getElementById('institucion').value;
    const contrasenna = document.getElementById('contrasenna').value;
    

    if (!nombre || !email || !edad || !contrasenna) {
        alert('Por favor, completa todos los campos obligatorios.');
        return;
    }

    users.push({ nombre, email, edad, institucion, contrasenna });
    localStorage.setItem('users', JSON.stringify(users));

    alert(`Gracias por registrarte, ${nombre}. Has recibido un descuento del 10% en tu próxima compra!`);

}

document.getElementById('registroForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    registerUsuario();
});

function loginUsuario(){
    const loginEmail  = document.getElementById('email')?.value;
    const loginContrasenna = document.getElementById('contrasenna')?.value;
    console.log('login intento:', loginEmail, loginContrasenna, 'usuarios:', users);
    const user = users.find(u => u.email === loginEmail && u.contrasenna === loginContrasenna);
    if (user) {
        alert(`Bienvenido de nuevo, ${user.nombre}!`);
        if (user.email === 'admin@admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'index.html';
        }
    } else {
        alert('Credenciales incorrectas. Por favor, intenta de nuevo.');
    }
}


document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    loginUsuario();
});
