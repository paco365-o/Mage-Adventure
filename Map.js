let IslandNumber = 1

console.log(localStorage.getItem("IslandVisNumber"))
let Island1 = {
  ids: ["9.9", "3.7", "12.11", "8.8", "5.8", "11.9"],
  name: ["Forest", "Dock", "Village", "Lake", "City", "Plains"],
  function: ["Levels/Island1/Forest.js", "Levels/Island1/Dock.js", "Village.js", "Lake", "Levels/Island1/City.js", "Levels/Island1/Plains.js"],
  height: ["1250px","1250px", "1250px", "1250px", "1250px", "1250px"],
  level: ["Level.html","Level.html", "Village.html", "Level.html", "Level.html", "Level.html"],
  type: ["Fight", "Area", "Area", "Fight", "Area" ,"Fight"], 
  ButtonVisNumber: ["2", "4", "1", "3", "3", "1"],
  VisNumber: "1", 
  islandname: "Plains Island",
  difficulty: "Pablo"
};

let Island2 = {
  ids: ["9.9", "4.9", "7.4"],
  name: ["Oasis", "Ruins", "Piramid"],
  function: ["Levels/Island2/Oasis.js", "Levels/Island2/Ruins.js", "Levels/Island2/Piramid.js"],
  height: ["1250px","1250px", "1250px", "1250px", "1250px", "1250px"],
  level: ["Level.html","Level.html", "Level.html"],
  type: ["Area", "Fight", "Area"], 
  ButtonVisNumber: ["1", "3", "2"],
  VisNumber: "1", 
  islandname: "Desert Island",
  difficulty: "Pablo"
};

console.log(Island1.ids[1])
console.log(Island1.name[1])
console.log(Island1.function[1])

localStorage.setItem("LevelWin", 1);

function Island() {

let Island

let contenedor = document.getElementById("MapImage");

const botones = contenedor.querySelectorAll('button');

botones.forEach(boton => boton.remove());


    if (IslandNumber === 1) {
        Island = Island1
        contenedor.style.backgroundImage = "url('Levels/Island1/PlainsIsland.png')";
    }

    if (IslandNumber === 2) {
        Island = Island2
        contenedor.style.backgroundImage = "url('Levels/Island2/DesertIsland.png')";
    }

    if (IslandNumber === 3) {
        Island = Island3
        contenedor.style.backgroundImage = "url('Textures/Mountain.png')";
    }

    if (IslandNumber === 4) {
        Island = Island4
        contenedor.style.backgroundImage = "url('Textures/Savana.png')";
    }

    if (IslandNumber === 5) {
        Island = Island5
        contenedor.style.backgroundImage = "url('Textures/TropicalRainfoset.png')";
    }

    if (IslandNumber === 6) {
        Island = Island6
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

    if (IslandNumber === 7) {
        Island = Island7
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

    if (IslandNumber === 8) {
        Island = Island8
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

    if (IslandNumber === 9) {
        Island = Island9
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

    if (IslandNumber === 10) {
        Island = Island10
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

  let IslandName = document.getElementById("Island");
  IslandName.textContent = Island.islandname

  let Difficulty = document.getElementById("Difficulty");
  Difficulty.textContent = Island.difficulty

	for (let i = 0; i < Island.ids.length; i++) {
	
	// 1. Seleccionar el div por su ID
	let contenedor = document.getElementById(Island.ids[i]);
	
	// 2. Crear el elemento botón
	let boton = document.createElement('button');
	
	// 3. Configurar el botón (texto, clase, evento, etc.)
	boton.textContent = Island.name[i];
	
	// Opcional: Añadir una acción al hacer clic
	boton.addEventListener('click', () => {

  localStorage.setItem("ButtonLinkName", Island.name[i]);
  localStorage.setItem("ButtonLinkPath", Island.function[i]);
  localStorage.setItem("ButtonLinkHeight", Island.height[i]);
  localStorage.setItem("ButtonLinkLevel", Island.level[i]);
  localStorage.setItem("ButtonLinkType", Island.type[i]);
  localStorage.setItem("ButtonLink", 1);
	});

    if (!(localStorage.getItem("IslandVisNumberOld") > 0)) {
        localStorage.setItem("IslandVisNumberOld", Island.VisNumber);
        console.log(Island.VisNumber)
        console.log(localStorage.getItem("IslandVisNumberOld"))
    }
    console.log(localStorage.getItem("IslandVisNumberOld"))


    console.log(localStorage.getItem("IslandVisNumberNew"))
    console.log(localStorage.getItem("IslandVisNumberOld"))
    console.log(Island.VisNumber)
    if (localStorage.getItem("LevelWin") != 0 && localStorage.getItem("IslandVisNumberNew") > localStorage.getItem("IslandVisNumberOld")) {

        Island.VisNumber = localStorage.getItem("IslandVisNumberNew");

        localStorage.setItem("IslandVisNumberOld", localStorage.getItem("IslandVisNumberNew"));

        localStorage.setItem("LevelWin", 0);
    }

    else {
        Island.VisNumber = localStorage.getItem("IslandVisNumberOld");

        localStorage.setItem("LevelWin", 0);
    }

    console.log("-------------------")
    console.log("IslandVis = " + Island.VisNumber)
    console.log("ButtonVis = " + Island.ButtonVisNumber[i])
    console.log("-------------------")
    if (Island.VisNumber < Island.ButtonVisNumber[i]) {
        console.log("IslandVis = " + Island.VisNumber)
        console.log("ButtonVis = " + Island.ButtonVisNumber[i])
        boton.classList.add('oculto');
        console.log("oculto")
    }

    else if (Island.VisNumber >= Island.ButtonVisNumber[i]) {
        console.log("IslandVis = " + Island.VisNumber)
        console.log("ButtonVis = " + Island.ButtonVisNumber[i])
        boton.classList.remove('oculto');
        console.log("visible")
    }

	// 4. Insertar el botón dentro del div
	contenedor.appendChild(boton);

    console.log("*-----------------*")

	}
}

function Next() {
    
    if (IslandNumber < 20) {
        IslandNumber += 1
    }

    Island()
}

function Previous() {
    
    if (IslandNumber > 1) {
        IslandNumber -= 1
    }

    Island()
}

Island()
