console.log("Shop")

let Container = document.getElementById("container");
Container.style.backgroundImage = "url('Levels/Island1/Blacksmith.png')";
Container.style.backgroundSize = "cover";       // Hace que cubra todo el espacio
Container.style.backgroundPosition = "center";
Container.style.backgroundRepeat = "no-repeat";

let Level = {
  ids: ["1.1", "1.5", "6.13"],
  name: ["Buy Copper Sword", "Buy Silver Sword", "Talk"],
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

  if (Level.name[i] === "Buy Copper Sword") {
    BuyCopper()
  }

  if (Level.name[i] === "Buy Silver Sword") {
    BuySilver()
  }

  if (Level.name[i] === "Talk") {
    Talk()
  }

	});

    // 4. Insertar el botón dentro del div
	contenedor.appendChild(boton);

}


function BuyCopper() {

  document.getElementById("1.2").textContent = "You bought a Copper Sword";
}

function BuySilver() {

  document.getElementById("1.6").textContent = "You bought a Silver Sword";
}

function Talk() {
  
  if (false) {// Checking for a bucket with a future inventory

    document.getElementById("6.1").textContent = "You got water";

  }

  else {
    document.getElementById("6.1").textContent = "You don't have a bucket";
  }
}