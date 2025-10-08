//DOM---------------------
// Busca en el documento HTML el elemento con el id="listaPokemon".
// Es el contenedor donde se insertarán las tarjetas de los Pokémon.
const listaPokemon = document.querySelector('#listaPokemon');

// Busca todos los elementos con la clase .btn-header.
const botonesHeader = document.querySelectorAll('.btn-header');

// Guarda la URL base de la API pública de Pokémon.
let URL = "https://pokeapi.co/api/v2/pokemon/";

 

//----------------------------------------------------
//oBTENER POKEMON
// -------------------------------------------------------
//Recorrer 151 pokemon
for (let i = 1; i <= 151; i++) {
    fetch(URL + i)          //La función fetch() sirve para hacer una solicitud HTTP concatenando el numero del poke
        .then((response) => response.json()) //Cuando llega la respuesta, la convierte en un objeto JSON 
        .then(data => mostrarPokemon(data))
}


// -------------------------------------------------------
//FUNCIÓN PARA MOSTRAR CADA POKÉMON EN PANTALLA
// -------------------------------------------------------

// poke es el objeto JSON que devuelve la API.
function mostrarPokemon(poke) {

    // poke.types es un array de objetos cada objeto tiene nombre dentro de type.name
    //map() recorre el array y devuelve un <p> por cada tipo
    let tipos = poke.types.map((type) => 
        `<p class=" ${type.type.name} tipo">${type.type.name}</p>`);

     // join(' ') une todos los <p> en un solo string separado por espacios.
    tipos = tipos.join(' '); 

// -------------------------------------------------
// FORMATEAR EL ID DEL POKÉMON
// ---------------------------------------------------

//Convierte el número del ID a string para poder medir su longitud
    let pokeId = poke.id.toString();
    // Agrega ceros adelante según la cantidad de dígitos
    if (pokeId.length === 1){
        pokeId = "00" + pokeId;
    } else if(pokeId.length === 2){
        pokeId = "0" + pokeId;
    }


// ---------------------------------------------------
//CREAR Y RELLENAR LA TARJETA HTML DEL POKÉMON
//---------------------------------------------------

 // Crea un nuevo elemento <div> vacío
    const div = document.createElement("div"); //Crea un nuevo elemento HTML desde JavaScript
    // Le agrega la clase CSS "pokemon"
    div.classList.add("pokemon");
    // InsertO dentro del div todo el contenido HTML
    div.innerHTML = `<p class="pokemon-id-back">#${pokeId}</p> 
                    <div class="pokemon-imagen">
                        <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
                    </div>
                    <div class="pokemon-info">
                        <div class="nombre-contenedor">
                            <p class="pokemon-id">#${pokeId}</p>
                            <h2 class="pokemon-nombre">${poke.name}</h2>
                        </div>
                        <div class="pokemon-tipo">
                            ${tipos}
                        </div>
                        <div class="pokemon-stats">
                            <p class="stat">${poke.height}M</p>
                            <p class="stat">${poke.weight}KG</p>
                        </div>
                    </div>`;
                    //Rellena el interior del elemento con código HTML
    listaPokemon.append(div); //Agregá este nuevo div dentro de #listaPokemon
}


// -------------------------------------------------------
// FILTROS POR TIPO (BOTONES)
// -------------------------------------------------------

// Recorre todos los botones del encabezado
botonesHeader.forEach(boton =>
    // Por cada uno, agrega un (click)
    boton.addEventListener('click', (e) => {
    // Guarda el id del botón clickeado    
    const botonId = e.currentTarget.id; 
    // Limpia la lista antes de mostrar
    listaPokemon.innerHTML = ''; 

    // Vuelve a recorrer los 151 pokemoon para filtrar
    for (let i = 1; i <= 151; i++) {
        fetch(URL + i)          //La función fetch() sirve para hacer una solicitud HTTP
            .then((response) => response.json()) //Cuando llega la respuesta, la convierte en un objeto JSON legible
            .then(data => {
                if (botonId === 'ver-todos') {
                    mostrarPokemon(data);
                }else{
                // Extrae los nombres de los tipos 
                const tipos = data.types.map(type => type.type.name);
                // Si alguno de los tipos coincide con el id del botón
                if (tipos.some(tipo => tipo.includes(botonId))) {
                    mostrarPokemon(data);
                }
                }
                
            })
    }
}));
/*
<div class="pokemon">
                    <p class="pokemon-id-back">#025</p>
                    <div class="pokemon-imagen">
                        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" alt="pikachu">
                    </div>
                    <div class="pokemon-info">
                        <div class="nombre-contenedor">
                            <p class="pokemon-id">#025</p>
                            <h2 class="pokemon-nombre">Pikachu</h2>
                        </div>
                        <div class="pokemon-tipo">
                            <p class="electric tipo">ELECTRIC</p>
                            <p class=" grass tipo">GRASS</p>
                        </div>
                        <div class="pokemon-stats">
                            <p class="stat">4m</p>
                            <p class="stat">60kg</p>
                        </div>
                    </div>
                </div>
*/