console.log("Dock")

let Container = document.getElementById("container");
Container.style.backgroundImage = "url('Levels/Island1/Dock.png')";

let Level = {
  ids: ["7.4", "3.13"],
  name: ["Go Inside", "Go on an Adventure"],
};

for (let i = 0; i < Level.ids.length; i++) {
	
	// 1. Seleccionar el div por su ID
	let contenedor = document.getElementById(Level.ids[i]);
	
	// 2. Crear el elemento botón
	let boton = document.createElement('button');
	
	// 3. Configurar el botón (texto, clase, evento, etc.)
	boton.textContent = Level.name[i];
	
	// Opcional: Añadir una acción al hacer clic
	boton.addEventListener('click', () => {

  if (Level.name[i] === "Talk") {
    Talk()
  }

	});

    // 4. Insertar el botón dentro del div
	contenedor.appendChild(boton);

}

function Talk() {
  
  localStorage.setItem("ChatText", "Hello young one. I once was like you: fast, strong ... creative.;Now I am an old man with a small boat. I've had lots of fun adventures with that boat;That painting is from when I did a trip into the big see. I had lot's of fun adventures.;That boat is useless for me now. Would you like to have it? Maybe you can have a fun adventure like how I did.;Good luck on your Adventure.");
  localStorage.setItem("ChatDuration", "1000");
  localStorage.setItem("ChatSize", "30px");
  localStorage.setItem("ChatType", "Buttons");

  localStorage.setItem("IslandVisNumberNew", 4);
localStorage.setItem("LevelWin", 1);

}