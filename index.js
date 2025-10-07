const listaPokemon = document.querySelector('#listaPokemon');
const botonesHeader = document.querySelectorAll('.btn-header');
let URL = "https://pokeapi.co/api/v2/pokemon/";

//Recorrer 151 pokemon
for (let i = 1; i <= 151; i++) {
    fetch(URL + i)          //La función fetch() sirve para hacer una solicitud HTTP
        .then((response) => response.json()) //Cuando llega la respuesta, la convierte en un objeto JSON legible
        .then(data => mostrarPokemon(data))
}

//Mostrar Pokemon. Crea tarjetas con la información de cada pokemon
function mostrarPokemon(poke) {

    //tipos
    let tipos = poke.types.map((type) => 
        `<p class=" ${type.type.name} tipo">${type.type.name}</p>`);
    tipos = tipos.join(' '); //Convierte el array en un string

    let pokeId = poke.id.toString();
    if (pokeId.length === 1){
        pokeId = "00" + pokeId;
    } else if(pokeId.length === 2){
        pokeId = "0" + pokeId;
    }


    const div = document.createElement("div"); //Crea un nuevo elemento HTML desde JavaScript
    div.classList.add("pokemon");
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

botonesHeader.forEach(boton => boton.addEventListener('click', (e) => {
    const botonId = e.currentTarget.id; 

    listaPokemon.innerHTML = ''; //Limpia la lista de pokemones

    for (let i = 1; i <= 151; i++) {
        fetch(URL + i)          //La función fetch() sirve para hacer una solicitud HTTP
            .then((response) => response.json()) //Cuando llega la respuesta, la convierte en un objeto JSON legible
            .then(data => {
                if (botonId === 'all') {
                    mostrarPokemon(data);
                }else{

                const tipos = data.types.map(type => type.type.name);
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